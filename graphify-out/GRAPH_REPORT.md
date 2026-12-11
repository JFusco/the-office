# Graph Report - the-office  (2026-12-11)

## Corpus Check
- 1724 files · ~766,028 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9421 nodes · 43384 edges · 212 communities (204 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1349 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9595e8ca`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ref_zod
- tracking-issue.ts
- MapView.tsx
- closeout-recovery.ts
- digest
- activeEffectId
- officeTime
- index.tsx
- incidents/routes.ts
- handsOff
- PMQueue.tsx
- jira-stage.ts
- App.tsx
- request.ts
- metadata-park-words.ts
- http/context.ts
- resume-outcome.ts
- metadata-recheck-cards.ts
- pilot-delivery.ts
- jiraBinding
- team-conversation-pump.ts
- write-boundary.ts
- features/workflow.ts
- github-delivery.ts
- operationPaths
- provider-observation.ts
- credential-spans.ts
- run-retrospective.ts
- scheduled-captures.ts
- dispatch-resume.ts
- OfficeScene.tsx
- maintenance/maintenance.ts
- constellation-runtime.ts
- accessibility-sources.ts
- pre-tool-vendor-readback.ts
- assignments.ts
- covered-alert/observe.ts
- stopped-record.ts
- backlog-promotion-ledger.ts
- conversations/conversations.ts
- pre-tool-command-inventory.py
- cms-handoff/capture.ts
- incidents.ts
- deploy.ts
- index.ts
- command
- readiness/failed-check-diagnosis.ts
- deployed-fixes.ts
- blocker-followups.ts
- project-policy.ts
- delivery-retry.ts
- ref_node_path
- pr-observation-graphql.ts
- judge-resumes.ts
- ref_zod
- Conversation.tsx
- transport.ts
- project-bindings.ts
- currentAssignment
- deploy-plan.ts
- agents.ts
- routing.ts
- work.ts
- worker-runtime.ts
- indeterminate
- record-trigger.ts
- investigations/ledger.ts
- call-scope.ts
- TicketJob
- audit.ts
- recovery-read-scope.ts
- coordination.ts
- shared.ts
- projects.ts
- deploy-plan.ts
- engine.ts
- prompts/conversations.ts
- Role
- ref_node_sqlite
- http/commands.ts
- ref_node_child_process
- .getEffect
- ticket-evidence.ts
- own-work.ts
- common.cjs
- verify-retirement.ts
- ref_node_crypto
- .transaction
- Offices
- weekly-rollup.ts
- service-health.ts
- coordination-pump.ts
- restart-writer.ts
- superseded-wiki-pr.ts
- run-accounting.ts
- session-bridge.ts
- cms-source-coverage.ts
- archive-plan.cjs
- pilot-delivery.ts
- sanitize
- cost-ledger.ts
- security.ts
- observe-github-merges.ts
- jira-time.ts
- installation-token.ts
- canonical
- telemetry.ts
- backup-stores.ts
- Goals.tsx
- local-history.ts
- bot-redo/ledger.ts
- it-specialist.ts
- session-context-file.ts
- record-push.ts
- session-context-client.ts
- brain-maintenance.ts
- outbox.ts
- time-scope.ts
- goal-reviews.ts
- controller-runtime.ts
- daily-cto.ts
- classify-marked-commits.ts
- TelemetryPanel.tsx
- SourceScanArchive
- DeploymentFence
- features.ts
- telemetry/report.ts
- follow-production.ts
- replay.ts
- poll-timings.ts
- harness-baseline.ts
- session-bridge.ts
- RecoveryReadEvidence
- jiraBinding
- session-context-file.ts
- OfficeSnapshot
- quota-writer-attribution.ts
- local-config.ts
- process.ts
- brain/reader.ts
- scheduler.ts
- on-merge-sync.cjs
- draft-provenance.ts
- .activeClaims
- source-review-evidence.ts
- pnpm-age-violation.ts
- preferences-store.ts
- refresh-issue-state.cjs
- knowledge.ts
- marker-correction.ts
- sign-in-unpark.ts
- blocked-implement-refusal.ts
- owned-artifact.ts
- return-to-pickup.ts
- bot-redo/reconcile.ts
- source-scan-archive.ts
- retired-completion.ts
- viewer.js
- publish-pr.ts
- session-scope.ts
- jira-reads.ts
- plans.cjs
- wiki-inventory-claim.ts
- timed-statements.ts
- OfficeProject
- source-comparison.ts
- assignment-poll.ts
- useLiveTiming.ts
- retire-backlogged.ts
- reconcile-merges.cjs
- json-layers.ts
- Execute
- project-graphql.ts
- bare-value.ts
- offices.ts
- accepted.ts
- call-ledger.ts
- genuineGap
- conflict-refresh-budget.ts
- resume-arrivals.ts
- source-review-boundary.ts
- connectWith
- deploy-journal.ts
- delivery-subject.ts
- validate_pr_body.cjs
- excerpts.ts
- claude-session-inventory.ts
- jira-plan-gate.ts
- child-credentials.ts
- .constructor
- extract-worker.mjs
- merge-wiki-sync.cjs
- qa-case/selection.ts
- github-backlog.ts
- wait-idle.ts
- reconcile-merges.cjs
- JiraWorklogTransport
- highestStableAtLeast
- jira-attempts.ts
- session-snapshot-cleanup.ts
- unsent-time.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- reuse-quality.mjs
- restoreInPlace
- command-registry.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 666 edges
2. `TicketJob` - 405 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 220 edges
5. `command()` - 189 edges
6. `holdReason()` - 185 edges
7. `currentAssignment()` - 170 edges
8. `OfficeSnapshot` - 145 edges
9. `StageResult` - 144 edges
10. `workKey()` - 133 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `CurrentMark()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts
- `TicketTimeline()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts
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

## Communities (212 total, 8 thin omitted)

### Community 0 - "ref_zod"
Cohesion: 0.03
Nodes (198): readQuotaCandidate(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, readOriginalWriter(), inventory() (+190 more)

### Community 1 - "tracking-issue.ts"
Cohesion: 0.08
Nodes (46): coveredIssueReadback(), closure(), comment(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue() (+38 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.07
Nodes (57): guidanceExcerpt(), knowledgeSnapshot(), bounded(), committedKnowledgeMap(), knowledgeMap(), KnowledgeActivity, KnowledgeEdge, KnowledgeMap (+49 more)

### Community 3 - "closeout-recovery.ts"
Cohesion: 0.07
Nodes (56): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+48 more)

### Community 4 - "digest"
Cohesion: 0.05
Nodes (120): runHarnessStage(), metadataParkRecheck(), Park, parkLease(), requestPublishedMetadataRecheck(), acceptedConflictUpdate(), Binding, Content (+112 more)

### Community 5 - "activeEffectId"
Cohesion: 0.06
Nodes (79): unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, originalWriterPull() (+71 more)

### Community 6 - "officeTime"
Cohesion: 0.06
Nodes (113): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+105 more)

### Community 7 - "index.tsx"
Cohesion: 0.05
Nodes (91): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+83 more)

### Community 8 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (51): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+43 more)

### Community 9 - "handsOff"
Cohesion: 0.07
Nodes (79): assertRecoveredImplementationApproach(), stopReason(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, reviewEvidenceProblem(), storeReviewBytes() (+71 more)

### Community 10 - "PMQueue.tsx"
Cohesion: 0.05
Nodes (94): jiraQueueProgress(), nextStage(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles (+86 more)

### Community 11 - "jira-stage.ts"
Cohesion: 0.06
Nodes (53): movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructionsFor(), REVIEW_FINDINGS_RULE, latestQA(), notPassedInLatestQA(), QACoverage (+45 more)

### Community 12 - "App.tsx"
Cohesion: 0.05
Nodes (64): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+56 more)

### Community 13 - "request.ts"
Cohesion: 0.12
Nodes (32): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox(), renovateControl(), readBackRedo() (+24 more)

### Community 14 - "metadata-park-words.ts"
Cohesion: 0.38
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 15 - "http/context.ts"
Cohesion: 0.16
Nodes (7): ITSpecialist, ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 16 - "resume-outcome.ts"
Cohesion: 0.10
Nodes (29): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+21 more)

### Community 17 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (83): defaultPickupStatus(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, decisionMarker() (+75 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (64): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), jiraRepairable() (+56 more)

### Community 19 - "jiraBinding"
Cohesion: 0.08
Nodes (61): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+53 more)

### Community 20 - "team-conversation-pump.ts"
Cohesion: 0.08
Nodes (48): assertConversationReadback(), finishSupersededReadback(), pump(), githubPRDescription(), AzureMonitor, buildUrl(), readInPairs(), collectCTOFacts() (+40 more)

### Community 21 - "write-boundary.ts"
Cohesion: 0.03
Nodes (140): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+132 more)

### Community 22 - "features/workflow.ts"
Cohesion: 0.08
Nodes (51): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+43 more)

### Community 23 - "github-delivery.ts"
Cohesion: 0.03
Nodes (184): BasePreflightBoardRetry, writerRestartInstruction(), StoppedWriter, removeAdoptedClone(), notOwned(), findingsBlock(), assertDeliveryMayMutate(), assertMayMutate() (+176 more)

### Community 24 - "operationPaths"
Cohesion: 0.34
Nodes (10): Body, DeploymentFenceState, fenceTokenDigest(), operationPaths(), createDeployToken(), readDeployToken(), removeDeployToken(), endDeployment() (+2 more)

### Community 25 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 26 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 27 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (59): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+51 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.17
Nodes (37): createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+29 more)

### Community 29 - "dispatch-resume.ts"
Cohesion: 0.12
Nodes (56): currentOutbox(), retryCaseLaneReadback(), enqueueCaseReadback(), admissible(), canonical(), expectedWait(), CheckpointEligibility, checkpointEligibility() (+48 more)

### Community 30 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 31 - "maintenance/maintenance.ts"
Cohesion: 0.10
Nodes (22): qualify(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), easternDate(), GitHubMaintenance (+14 more)

### Community 32 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (40): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+32 more)

### Community 33 - "accessibility-sources.ts"
Cohesion: 0.04
Nodes (79): GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, OPERATOR_LOGIN, Assign, Board, Content, GitHubIssuePublisher (+71 more)

### Community 34 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (35): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+27 more)

### Community 35 - "assignments.ts"
Cohesion: 0.10
Nodes (24): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), KnowledgeContext, officeKnowledgeSnapshot(), lessonForProject(), AssignmentLookups, assignmentLookups (+16 more)

### Community 36 - "covered-alert/observe.ts"
Cohesion: 0.07
Nodes (67): assessOriginal(), privatePath(), coveredAuthority(), assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryLimits (+59 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.08
Nodes (51): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), StopFacts, normalizeCause(), IncidentCollector, COLLECTORS, SOURCE_OF (+43 more)

### Community 38 - "backlog-promotion-ledger.ts"
Cohesion: 0.07
Nodes (65): Admission, admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane(), firstBacklog() (+57 more)

### Community 39 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (37): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), ctoInputIdentityMatches() (+29 more)

### Community 40 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 41 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (39): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+31 more)

### Community 42 - "incidents.ts"
Cohesion: 0.07
Nodes (59): deliveryRetryDecisions(), attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint() (+51 more)

### Community 43 - "deploy.ts"
Cohesion: 0.11
Nodes (41): ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, DeployFacts (+33 more)

### Community 44 - "index.ts"
Cohesion: 0.07
Nodes (50): incidentsRoute(), resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+42 more)

### Community 45 - "command"
Cohesion: 0.09
Nodes (31): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+23 more)

### Community 46 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.13
Nodes (28): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+20 more)

### Community 47 - "deployed-fixes.ts"
Cohesion: 0.18
Nodes (23): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+15 more)

### Community 48 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (58): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+50 more)

### Community 49 - "project-policy.ts"
Cohesion: 0.12
Nodes (27): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+19 more)

### Community 50 - "delivery-retry.ts"
Cohesion: 0.06
Nodes (79): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+71 more)

### Community 51 - "ref_node_path"
Cohesion: 0.05
Nodes (86): currentBoundWorker(), readBoundRecovery(), readBoundResult(), assessmentDomain, hash, payload, row, SessionRoots (+78 more)

### Community 52 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (50): withGitHubOperation(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), includeBody() (+42 more)

### Community 53 - "judge-resumes.ts"
Cohesion: 0.08
Nodes (31): absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, judgeResumes(), JudgeResumesInput, Open (+23 more)

### Community 54 - "ref_zod"
Cohesion: 0.08
Nodes (52): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+44 more)

### Community 55 - "Conversation.tsx"
Cohesion: 0.10
Nodes (36): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, ChatMarkdown, MessageText(), slackMessageStatus() (+28 more)

### Community 56 - "transport.ts"
Cohesion: 0.08
Nodes (38): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile() (+30 more)

### Community 57 - "project-bindings.ts"
Cohesion: 0.17
Nodes (18): prUrl(), ProviderPR, readAzurePRs(), fullActivePRs(), observation(), PRRead, nativeRead(), preflightPRs() (+10 more)

### Community 58 - "currentAssignment"
Cohesion: 0.13
Nodes (33): inspect(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, incompleteDeliveryWriters(), requireDeliveryAuthority(), gateRegisteredDelivery() (+25 more)

### Community 59 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (40): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+32 more)

### Community 60 - "agents.ts"
Cohesion: 0.04
Nodes (59): ConversationResultSchema, followupReadOnly(), slackSendPrompt(), SlackResultSchema, SlackVerificationSchema, HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema (+51 more)

### Community 61 - "routing.ts"
Cohesion: 0.10
Nodes (20): readBoundedNoFollowSync(), qaPolicyRoute(), validModelSetting(), accountKey(), currentSubscription(), Subscription, QuotaAssignment, QuotaObservations (+12 more)

### Community 62 - "work.ts"
Cohesion: 0.08
Nodes (38): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+30 more)

### Community 63 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (77): itChatPrompt(), pendingQuotaWriter(), candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp (+69 more)

### Community 64 - "indeterminate"
Cohesion: 0.10
Nodes (54): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+46 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.10
Nodes (38): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+30 more)

### Community 66 - "investigations/ledger.ts"
Cohesion: 0.08
Nodes (47): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow (+39 more)

### Community 67 - "call-scope.ts"
Cohesion: 0.08
Nodes (47): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+39 more)

### Community 68 - "TicketJob"
Cohesion: 0.04
Nodes (60): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+52 more)

### Community 69 - "audit.ts"
Cohesion: 0.07
Nodes (56): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+48 more)

### Community 70 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 71 - "coordination.ts"
Cohesion: 0.06
Nodes (30): reconcileNoticeConfirmations(), savePickup(), completeNativeCheckpoint(), BrainFollowup, checkpointOutcome(), Outcome, queueCheckpointRetry(), readBackCheckpoint() (+22 more)

### Community 72 - "shared.ts"
Cohesion: 0.04
Nodes (77): ConversationRetry, comparableSlackText(), labelIsUrl(), NOT_AT_TARGET, harnessStageResult(), receipt(), TRACKER_WRITE_WINDOW_MS, TrackerEffects (+69 more)

### Community 73 - "projects.ts"
Cohesion: 0.11
Nodes (20): project, [projectId, jobId, ...extra], [id, job, ...extra], project, LEGACY_JIRA_CONNECTION, file, project, root (+12 more)

### Community 74 - "deploy-plan.ts"
Cohesion: 0.08
Nodes (44): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership() (+36 more)

### Community 75 - "engine.ts"
Cohesion: 0.06
Nodes (31): deliveryIntakeBlocker(), closingCandidates(), noQuotaHold, ResumeProject, enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch (+23 more)

### Community 76 - "prompts/conversations.ts"
Cohesion: 0.18
Nodes (12): ctoChatPrompt(), jiraChatPrompt(), READABLE_REPLY, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, boundedCTOContext(), project() (+4 more)

### Community 77 - "Role"
Cohesion: 0.10
Nodes (42): DeliverySlot, label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId (+34 more)

### Community 78 - "ref_node_sqlite"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 79 - "http/commands.ts"
Cohesion: 0.10
Nodes (28): configureNotices(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), decideImplementation(), configureKnowledge(), declineLessonIssue(), reactivateLesson() (+20 more)

### Community 80 - "ref_node_child_process"
Cohesion: 0.08
Nodes (29): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+21 more)

### Community 81 - ".getEffect"
Cohesion: 0.08
Nodes (35): originalBoardWrite(), settleOriginalBoard(), publishFeature(), assignUnownedIssue(), GitHubOperations, executeGitHubWrite(), reconcileGitHubWrite(), withWriteCredential() (+27 more)

### Community 82 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (33): attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment, EvidenceReadContext (+25 more)

### Community 83 - "own-work.ts"
Cohesion: 0.09
Nodes (32): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), Run, stoppedReadFailure(), StoppedReadTicket (+24 more)

### Community 84 - "common.cjs"
Cohesion: 0.09
Nodes (40): main(), parse(), connections(), fs, main(), path, fs, main() (+32 more)

### Community 85 - "verify-retirement.ts"
Cohesion: 0.10
Nodes (29): assessmentSubject(), matchesCoveredCloseIntent(), assertOriginalClaims(), originalClaimEvidence(), originalWorkers(), originalWriter(), fixedHandoffObservation(), matchesFixedObservation() (+21 more)

### Community 86 - "ref_node_crypto"
Cohesion: 0.14
Nodes (26): packedConsumerPnpmRepair(), sha256(), commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), assertQuestionVisibility(), applyHarnessAction() (+18 more)

### Community 87 - ".transaction"
Cohesion: 0.10
Nodes (35): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), helperTelemetry(), DELAYS, MAX_EXECUTIONS (+27 more)

### Community 88 - "Offices"
Cohesion: 0.13
Nodes (3): QuestionNotifications, InFlightOperations, Offices

### Community 89 - "weekly-rollup.ts"
Cohesion: 0.14
Nodes (20): deliveryMetrics(), median(), learningMetrics(), BRAIN_SCOPE, RollupResult, harperFolder(), RETROSPECTIVE_TIMEOUT, lastFriday() (+12 more)

### Community 90 - "service-health.ts"
Cohesion: 0.10
Nodes (25): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+17 more)

### Community 91 - "coordination-pump.ts"
Cohesion: 0.14
Nodes (37): conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding(), coveringDeliveryOwnsAlert() (+29 more)

### Community 92 - "restart-writer.ts"
Cohesion: 0.10
Nodes (40): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+32 more)

### Community 93 - "superseded-wiki-pr.ts"
Cohesion: 0.06
Nodes (85): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+77 more)

### Community 94 - "run-accounting.ts"
Cohesion: 0.10
Nodes (31): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+23 more)

### Community 95 - "session-bridge.ts"
Cohesion: 0.10
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 96 - "cms-source-coverage.ts"
Cohesion: 0.20
Nodes (14): CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance() (+6 more)

### Community 97 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 98 - "pilot-delivery.ts"
Cohesion: 0.15
Nodes (42): admissionBlocker(), intakeControls(), automaticPickupStatus(), promotionWait(), dependencyEligibility(), approvedDelivery(), bindDelivery(), featureEffectGate() (+34 more)

### Community 99 - "sanitize"
Cohesion: 0.13
Nodes (18): finishLegacyItReadback(), slackVerifyPrompt(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), coherentSendReceipt(), Receipt (+10 more)

### Community 100 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (30): NOT_LANDED_SETTLE_MS, captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress() (+22 more)

### Community 101 - "security.ts"
Cohesion: 0.13
Nodes (17): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+9 more)

### Community 102 - "observe-github-merges.ts"
Cohesion: 0.07
Nodes (40): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clearCooldown(), coolDown(), coolingDown() (+32 more)

### Community 103 - "jira-time.ts"
Cohesion: 0.15
Nodes (32): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+24 more)

### Community 104 - "installation-token.ts"
Cohesion: 0.10
Nodes (23): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+15 more)

### Community 105 - "canonical"
Cohesion: 0.27
Nodes (15): assertActionableFinding(), readRetainedSource(), compareSource(), readCapturedVersion(), canonical(), missingSourceKey(), scopeContains(), baselineLinksMatch() (+7 more)

### Community 106 - "telemetry.ts"
Cohesion: 0.09
Nodes (29): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+21 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 108 - "Goals.tsx"
Cohesion: 0.11
Nodes (24): SendMessage, FeatureList(), LessonsView(), CTOReview(), goalState, DailyCTO(), GoalHistory(), load() (+16 more)

### Community 109 - "local-history.ts"
Cohesion: 0.12
Nodes (22): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+14 more)

### Community 110 - "bot-redo/ledger.ts"
Cohesion: 0.21
Nodes (21): MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), belongsTo() (+13 more)

### Community 111 - "it-specialist.ts"
Cohesion: 0.12
Nodes (24): heldFor(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait(), informationalRecovery(), publishITReport(), ownAzureCheck() (+16 more)

### Community 112 - "session-context-file.ts"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 113 - "record-push.ts"
Cohesion: 0.11
Nodes (25): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+17 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+11 more)

### Community 115 - "brain-maintenance.ts"
Cohesion: 0.15
Nodes (16): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+8 more)

### Community 116 - "outbox.ts"
Cohesion: 0.05
Nodes (56): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+48 more)

### Community 117 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 118 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (22): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+14 more)

### Community 119 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (14): [cmd,...rawArgs], AppTrialCommandIO, StoreDatabase, alive(), ControllerMachine, option(), realMachine(), runController() (+6 more)

### Community 120 - "daily-cto.ts"
Cohesion: 0.07
Nodes (31): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+23 more)

### Community 121 - "classify-marked-commits.ts"
Cohesion: 0.08
Nodes (36): Classification, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+28 more)

### Community 122 - "TelemetryPanel.tsx"
Cohesion: 0.20
Nodes (19): TelemetryRow, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+11 more)

### Community 123 - "SourceScanArchive"
Cohesion: 0.19
Nodes (6): ArchiveBinding, ScanOrigin, assertCurrentSourceAcceptance(), prepareSourceEvidence(), ExpiredSourceArchive, SourceScanArchive

### Community 124 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 125 - "features.ts"
Cohesion: 0.08
Nodes (43): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+35 more)

### Community 126 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 127 - "follow-production.ts"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 128 - "replay.ts"
Cohesion: 0.14
Nodes (19): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+11 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 130 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 133 - "jiraBinding"
Cohesion: 0.18
Nodes (8): Assignment, contentSchema(), JiraIssuePublisher, Transition, descriptionPreimage(), plain(), publicationDescription(), jiraBinding()

### Community 134 - "session-context-file.ts"
Cohesion: 0.18
Nodes (16): Bound, packContextFailure(), PackedContextFailure, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 135 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (44): assignmentDiagnostics(), diagnosticContext(), knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek() (+36 more)

### Community 136 - "quota-writer-attribution.ts"
Cohesion: 0.19
Nodes (15): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+7 more)

### Community 137 - "local-config.ts"
Cohesion: 0.10
Nodes (39): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeJql(), intakeLocation(), projectListScope(), goalEvidencePath(), AlertAssessor (+31 more)

### Community 138 - "process.ts"
Cohesion: 0.10
Nodes (30): assetDownloader(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS (+22 more)

### Community 139 - "brain/reader.ts"
Cohesion: 0.13
Nodes (11): committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode, GraphPage, hash (+3 more)

### Community 140 - "scheduler.ts"
Cohesion: 0.10
Nodes (16): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+8 more)

### Community 141 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (29): fs, main(), path, { spawnSync }, hasSymlinkComponent(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 142 - "draft-provenance.ts"
Cohesion: 0.19
Nodes (17): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+9 more)

### Community 143 - ".activeClaims"
Cohesion: 0.05
Nodes (64): recoverCTOInput(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+56 more)

### Community 144 - "source-review-evidence.ts"
Cohesion: 0.11
Nodes (29): original(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue, archiveBinding, coverage (+21 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 146 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 147 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 148 - "knowledge.ts"
Cohesion: 0.05
Nodes (65): Accepted, acceptRetrospective(), normalizeStatement(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), improvementEligible(), curateLesson() (+57 more)

### Community 149 - "marker-correction.ts"
Cohesion: 0.08
Nodes (52): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+44 more)

### Community 150 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (18): MAX_SIGN_IN_UNPARKS, waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 151 - "blocked-implement-refusal.ts"
Cohesion: 0.23
Nodes (14): assertRefusalBinding(), assertRefusalInputs(), candidateMatches(), Refusal, approachApplies(), APPROACH_GUARD_REJECTION, ConflictingRefusal, keepsOwnContract() (+6 more)

### Community 152 - "owned-artifact.ts"
Cohesion: 0.19
Nodes (14): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), BoundedBytes, byteIdentity(), done(), readBoundedBytesNoFollowSync() (+6 more)

### Community 153 - "return-to-pickup.ts"
Cohesion: 0.25
Nodes (14): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+6 more)

### Community 154 - "bot-redo/reconcile.ts"
Cohesion: 0.28
Nodes (16): matchesRedo(), retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE (+8 more)

### Community 155 - "source-scan-archive.ts"
Cohesion: 0.16
Nodes (14): CaptureRecipient, captureRecipient(), maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed (+6 more)

### Community 156 - "retired-completion.ts"
Cohesion: 0.13
Nodes (18): BrainStatusSchema, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion, digest (+10 more)

### Community 157 - "viewer.js"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 158 - "publish-pr.ts"
Cohesion: 0.15
Nodes (21): creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), createdContentSha256(), commitlintRejection(), developerPRContent(), Execute, officePRContent() (+13 more)

### Community 159 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 160 - "jira-reads.ts"
Cohesion: 0.08
Nodes (41): intakeEnumeration(), intakeMembership(), parksInJira(), jiraIntakePrompt(), jiraReadbackPrompt(), jiraTransitionPrompt(), plainResume(), readbackDispatchGuidance() (+33 more)

### Community 161 - "plans.cjs"
Cohesion: 0.15
Nodes (23): remoteSlug(), substantive(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover() (+15 more)

### Community 162 - "wiki-inventory-claim.ts"
Cohesion: 0.35
Nodes (13): wikiInventoryClaim(), WikiInventoryClaimDisplaced, inventoryEffectSnapshot(), recoverableInventoryClaim(), subject(), redoFor(), observeInventoryWait(), requeue() (+5 more)

### Community 163 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 164 - "OfficeProject"
Cohesion: 0.22
Nodes (14): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, OfficeConfigInputs, officeConfigRoute(), officeConfigSummary() (+6 more)

### Community 165 - "source-comparison.ts"
Cohesion: 0.15
Nodes (15): checkedScope, comparison, descriptor(), immutablePublisherEdition(), parsedDocument, proofMethod, PublisherRead, readPublisherVersion() (+7 more)

### Community 166 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (50): retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), pinCourier (+42 more)

### Community 167 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 168 - "retire-backlogged.ts"
Cohesion: 0.10
Nodes (32): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+24 more)

### Community 169 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 170 - "json-layers.ts"
Cohesion: 0.25
Nodes (10): unitsFrom(), decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE (+2 more)

### Community 171 - "Execute"
Cohesion: 0.26
Nodes (5): boundedOutput(), HistoryBudget, ClassifyInput, Execute, MarkerCheckInput

### Community 172 - "project-graphql.ts"
Cohesion: 0.05
Nodes (121): refreshBacklogPromotionOutbox(), resumeBasePreflightBoard(), recheckBasePreflight(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove() (+113 more)

### Community 173 - "bare-value.ts"
Cohesion: 0.25
Nodes (13): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+5 more)

### Community 174 - "offices.ts"
Cohesion: 0.28
Nodes (8): reconcileConversation(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), DELIVERY_CONCURRENCY, LEGACY_AUTOMATION, LOCAL_BINDINGS

### Community 175 - "accepted.ts"
Cohesion: 0.20
Nodes (13): recordAcceptedKnowledge(), sameSubject(), knowledgeCitation(), lessonCitation(), WorkerKnowledgeResult, LessonReference, KnowledgeCitation, KnowledgeOutcome (+5 more)

### Community 176 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 177 - "genuineGap"
Cohesion: 0.21
Nodes (12): apostropheEnd(), credentialSpans(), genuineGap(), labelBefore(), nameEnd(), nextAssignmentAt(), nonStringSpans(), ordered() (+4 more)

### Community 178 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 179 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (34): eventId(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactEvidence(), assessResumes(), Standing, forAssignment() (+26 more)

### Community 180 - "source-review-boundary.ts"
Cohesion: 0.27
Nodes (14): savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 181 - "connectWith"
Cohesion: 0.33
Nodes (6): twgProfile(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 182 - "deploy-journal.ts"
Cohesion: 0.24
Nodes (10): append(), assertNext(), DeployJournalView, DeployStepState, Entry, Header, Id, recordDeployStep() (+2 more)

### Community 183 - "delivery-subject.ts"
Cohesion: 0.33
Nodes (5): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation()

### Community 184 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 185 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 186 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 187 - "jira-plan-gate.ts"
Cohesion: 0.43
Nodes (4): externalPlanGap(), verifyFeatureEnhance(), JiraFeaturePublisher, jiraText()

### Community 188 - "child-credentials.ts"
Cohesion: 0.33
Nodes (5): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, PROMPTS

### Community 189 - ".constructor"
Cohesion: 0.10
Nodes (10): GitHubCalls, AppPrincipals, WriteCredential, QuotaGovernor, iso(), of(), RateLimitSamples, view() (+2 more)

### Community 190 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 191 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (25): countPaths(), { execFileSync }, failing, isId(), mergeWikiSync(), replay(), settle(), replayConflict() (+17 more)

### Community 192 - "qa-case/selection.ts"
Cohesion: 0.33
Nodes (5): laneRefusal, commit, evidence, selection, sha

### Community 193 - "github-backlog.ts"
Cohesion: 0.60
Nodes (5): afterProviderCutoff(), backlogIdentity(), currentBacklogArrival(), observeBacklog(), TriageSettings

### Community 194 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 195 - "reconcile-merges.cjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 198 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (27): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+19 more)

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 202 - "unsent-time.ts"
Cohesion: 0.18
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, readBackTime(), clearUnsent(), dueUnsent() (+6 more)

### Community 205 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 206 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 214 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 216 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 219 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `ref_zod`, `tracking-issue.ts`, `closeout-recovery.ts`, `digest`, `activeEffectId`, `handsOff`, `jira-stage.ts`, `request.ts`, `metadata-recheck-cards.ts`, `pilot-delivery.ts`, `jiraBinding`, `team-conversation-pump.ts`, `write-boundary.ts`, `features/workflow.ts`, `github-delivery.ts`, `provider-observation.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `dispatch-resume.ts`, `maintenance/maintenance.ts`, `accessibility-sources.ts`, `pre-tool-vendor-readback.ts`, `assignments.ts`, `covered-alert/observe.ts`, `backlog-promotion-ledger.ts`, `conversations/conversations.ts`, `cms-handoff/capture.ts`, `incidents.ts`, `index.ts`, `command`, `readiness/failed-check-diagnosis.ts`, `blocker-followups.ts`, `project-policy.ts`, `delivery-retry.ts`, `ref_node_path`, `pr-observation-graphql.ts`, `judge-resumes.ts`, `transport.ts`, `project-bindings.ts`, `currentAssignment`, `agents.ts`, `routing.ts`, `work.ts`, `worker-runtime.ts`, `indeterminate`, `record-trigger.ts`, `investigations/ledger.ts`, `TicketJob`, `audit.ts`, `coordination.ts`, `deploy-plan.ts`, `engine.ts`, `prompts/conversations.ts`, `http/commands.ts`, `.getEffect`, `ticket-evidence.ts`, `own-work.ts`, `verify-retirement.ts`, `ref_node_crypto`, `.transaction`, `Offices`, `weekly-rollup.ts`, `coordination-pump.ts`, `restart-writer.ts`, `superseded-wiki-pr.ts`, `run-accounting.ts`, `session-bridge.ts`, `pilot-delivery.ts`, `sanitize`, `cost-ledger.ts`, `observe-github-merges.ts`, `jira-time.ts`, `bot-redo/ledger.ts`, `it-specialist.ts`, `record-push.ts`, `brain-maintenance.ts`, `outbox.ts`, `time-scope.ts`, `goal-reviews.ts`, `daily-cto.ts`, `classify-marked-commits.ts`, `follow-production.ts`, `poll-timings.ts`, `jiraBinding`, `OfficeSnapshot`, `process.ts`, `scheduler.ts`, `draft-provenance.ts`, `.activeClaims`, `source-review-evidence.ts`, `knowledge.ts`, `marker-correction.ts`, `sign-in-unpark.ts`, `blocked-implement-refusal.ts`, `owned-artifact.ts`, `return-to-pickup.ts`, `bot-redo/reconcile.ts`, `retired-completion.ts`, `publish-pr.ts`, `jira-reads.ts`, `wiki-inventory-claim.ts`, `assignment-poll.ts`, `retire-backlogged.ts`, `Execute`, `project-graphql.ts`, `offices.ts`, `accepted.ts`, `resume-arrivals.ts`, `source-review-boundary.ts`, `delivery-subject.ts`, `jira-plan-gate.ts`, `.constructor`, `qa-case/selection.ts`, `github-backlog.ts`, `jira-attempts.ts`, `unsent-time.ts`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `ref_zod` be split into smaller, more focused modules?**
  _Cohesion score 0.029463040446304045 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `ref_zod`, `tracking-issue.ts`, `closeout-recovery.ts`, `digest`, `activeEffectId`, `officeTime`, `OfficeSnapshot`, `handsOff`, `PMQueue.tsx`, `scheduler.ts`, `request.ts`, `draft-provenance.ts`, `metadata-recheck-cards.ts`, `team-conversation-pump.ts`, `write-boundary.ts`, `sign-in-unpark.ts`, `github-delivery.ts`, `owned-artifact.ts`, `return-to-pickup.ts`, `blocked-implement-refusal.ts`, `marker-correction.ts`, `bot-redo/reconcile.ts`, `dispatch-resume.ts`, `publish-pr.ts`, `run-retrospective.ts`, `wiki-inventory-claim.ts`, `covered-alert/observe.ts`, `backlog-promotion-ledger.ts`, `retire-backlogged.ts`, `incidents.ts`, `Execute`, `project-graphql.ts`, `readiness/failed-check-diagnosis.ts`, `delivery-retry.ts`, `ref_node_path`, `conflict-refresh-budget.ts`, `delivery-subject.ts`, `transport.ts`, `currentAssignment`, `routing.ts`, `indeterminate`, `record-trigger.ts`, `call-scope.ts`, `audit.ts`, `recovery-read-scope.ts`, `shared.ts`, `deploy-plan.ts`, `.getEffect`, `verify-retirement.ts`, `coordination-pump.ts`, `restart-writer.ts`, `superseded-wiki-pr.ts`, `pilot-delivery.ts`, `observe-github-merges.ts`, `bot-redo/ledger.ts`, `it-specialist.ts`, `record-push.ts`, `outbox.ts`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `tracking-issue.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07923497267759563 - nodes in this community are weakly interconnected._
- **Why does `GitHubDelivery` connect `TicketJob` to `ref_zod`, `tracking-issue.ts`, `closeout-recovery.ts`, `digest`, `activeEffectId`, `handsOff`, `request.ts`, `metadata-recheck-cards.ts`, `marker-correction.ts`, `github-delivery.ts`, `blocked-implement-refusal.ts`, `bot-redo/reconcile.ts`, `publish-pr.ts`, `wiki-inventory-claim.ts`, `covered-alert/observe.ts`, `backlog-promotion-ledger.ts`, `assignment-poll.ts`, `retire-backlogged.ts`, `project-graphql.ts`, `command`, `readiness/failed-check-diagnosis.ts`, `delivery-retry.ts`, `ref_node_path`, `transport.ts`, `currentAssignment`, `indeterminate`, `audit.ts`, `recovery-read-scope.ts`, `shared.ts`, `engine.ts`, `http/commands.ts`, `.getEffect`, `coordination-pump.ts`, `restart-writer.ts`, `superseded-wiki-pr.ts`, `observe-github-merges.ts`, `bot-redo/ledger.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0667578659370725 - nodes in this community are weakly interconnected._
- **Should `closeout-recovery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.075 - nodes in this community are weakly interconnected._