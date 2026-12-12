# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1715 files · ~759,680 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9353 nodes · 42961 edges · 209 communities (200 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1340 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0643c001`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- owner-merged-stopped.ts
- ref_node_path
- digest
- .getEffect
- index.tsx
- HistoryRefusal
- agents.ts
- lesson-selection.ts
- OfficeSnapshot
- run-retrospective.ts
- board-preflight.ts
- MapView.tsx
- officeTime
- worker-runtime.ts
- decide-review.ts
- sanitize
- App.tsx
- index.ts
- ref_node_crypto
- jiraBinding
- accept-stage-result.ts
- retired-completion.ts
- stopped-record.ts
- implementation-recovery.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- statusField
- publish-pr.ts
- scheduled-captures.ts
- incidents/routes.ts
- requests.ts
- ref_zod
- OfficeScene.tsx
- github-check-selection.ts
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- jira-stage.ts
- source-review-evidence.ts
- coordination.ts
- pr-observation-graphql.ts
- digest
- StageResult
- .transaction
- judge-resumes.ts
- deploy-command.ts
- cms-handoff/capture.ts
- outbox.ts
- run-accounting.ts
- vendor-issue.ts
- holdReason
- transition-readback.ts
- constellation-runtime.ts
- knowledge.ts
- state-parts.ts
- enrollment-gate.ts
- call-scope.ts
- identity-runtime.ts
- app-config.ts
- hasUncertainEffects
- deploy-plan.ts
- sanitizeObject
- jira-azure/issue-publication.ts
- scheduled-captures.ts
- record-trigger.ts
- writer-admission.ts
- maintenance/maintenance.ts
- record-trigger.ts
- features.ts
- recovery-read-scope.ts
- source-scan-archive.ts
- ticket-evidence.ts
- TicketJob
- ownedPath
- demand-facts.ts
- recovery-read-scope.ts
- Role
- ref_node_sqlite
- deploy.ts
- route-activation.ts
- backup-stores.ts
- ticket-evidence.ts
- marker-correction.ts
- review-advisories.ts
- work.ts
- cost-ledger.ts
- investigations/ledger.ts
- daily-cto.ts
- scheduler.ts
- ServiceHealthPanel.tsx
- indeterminate
- Outbox.tsx
- common.cjs
- weekly-rollup.ts
- github-readiness.ts
- merge-wiki-sync.cjs
- request.ts
- accessibility-sources.ts
- assign-unowned-issue.ts
- cost-ledger.ts
- validate-stage.ts
- handsOff
- service-health.ts
- credential-spans.ts
- quota-writer-attribution.ts
- controller-runtime.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- bounded-session-refresh.ts
- spawn-command.ts
- session-bridge.ts
- http/context.ts
- routing.cjs
- session-context-client.ts
- projects.ts
- control-store.ts
- on-merge-sync.cjs
- shared.ts
- assignment-poll.ts
- original-git.ts
- archive-plan.cjs
- notifications.ts
- pr-conversation-comment.ts
- resume-control.ts
- transport.ts
- recover-it-handoff.ts
- state-parts.ts
- time-scope.ts
- poll-timings.ts
- security.ts
- session-bridge.ts
- harness-baseline.ts
- engine.ts
- follow-production.ts
- qa/assignment.ts
- http/commands.ts
- validate_wiki_pr_body.cjs
- postProofComment
- .now
- time-readback.ts
- dates.cjs
- session-context-file.ts
- DeploymentFence
- run.ts
- Execute
- session-scope.ts
- pre-push-boundary.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- GitHubOperations
- time-ledger.ts
- owned-artifact.ts
- jira-attempts.ts
- timed-statements.ts
- readiness/failed-check-diagnosis.ts
- command
- source-review-boundary.ts
- command-registry.ts
- ref_node_child_process
- owner-step-items.ts
- delivery-task.ts
- verify-covered-alert.ts
- codex-rollout.ts
- applyCorrection
- cms-handoff/ledger.ts
- push-destination.ts
- serve-graph.cjs
- audit.ts
- reconcile-merges.cjs
- telemetry/report.ts
- refresh-issue-state.cjs
- release-marker-policy.ts
- detail-html.cjs
- restoreInPlace
- connectWith
- live-reach.ts
- write-boundary.ts
- LiveSession
- office-time.ts
- sign-in-unpark.ts
- pre-tool-vendor-readback.ts
- admit-improvement.ts
- resume-outcome.ts
- JiraWorklogTransport
- exit-failure.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- marker-adoption.ts
- retire-backlogged.ts
- packed-consumer-pnpm.ts
- extract-worker.mjs
- dependabot-tracker-timeline.ts
- .emit
- restart-writer.ts
- unit-test-scope.mjs
- original-cache.ts
- reuse-quality.mjs
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- discovery-recovery.ts
- session-snapshot-cleanup.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 662 edges
2. `TicketJob` - 400 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 215 edges
5. `command()` - 189 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 145 edges
9. `StageResult` - 144 edges
10. `workKey()` - 131 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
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

## Communities (209 total, 9 thin omitted)

### Community 0 - "owner-merged-stopped.ts"
Cohesion: 0.19
Nodes (18): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+10 more)

### Community 1 - "ref_node_path"
Cohesion: 0.05
Nodes (70): file, folder, logs, root, qualify(), SessionRoots, WriterStore, quotaProposal() (+62 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (115): runHarnessStage(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+107 more)

### Community 3 - ".getEffect"
Cohesion: 0.04
Nodes (122): assessmentDomain, hash, payload, row, coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), closure() (+114 more)

### Community 4 - "index.tsx"
Cohesion: 0.05
Nodes (88): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+80 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (61): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+53 more)

### Community 6 - "agents.ts"
Cohesion: 0.03
Nodes (80): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+72 more)

### Community 7 - "lesson-selection.ts"
Cohesion: 0.05
Nodes (69): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage() (+61 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (99): packageAgeDetail(), withoutPackageAgeDetail(), DailyCTOSummary, deliveryRoles, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+91 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (55): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+47 more)

### Community 10 - "board-preflight.ts"
Cohesion: 0.09
Nodes (64): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), laneEffectKey(), readStatusEffect(), registeredStatusEffect(), hasStatusWriteReceipt(), shown() (+56 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.06
Nodes (62): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown (+54 more)

### Community 12 - "officeTime"
Cohesion: 0.07
Nodes (104): officeTime(), Conversation(), Outbox(), SlackDeliveryCard(), FeatureList(), ServiceHealthPanel(), labels, ServiceHealthRow() (+96 more)

### Community 13 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (72): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), assignmentSubject(), catalogLine(), assertBriefingScope(), contextPacket(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL (+64 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.07
Nodes (74): DECISION_KINDS, needsDecision(), admitTechnicalReviewPark(), APPROACH_GUARD_REJECTION, assertRecoveredImplementationApproach(), recordJobApproach(), quotaWriterReview(), verifyQuotaWriterReview() (+66 more)

### Community 15 - "sanitize"
Cohesion: 0.07
Nodes (49): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+41 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (80): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, BrainDrawer(), App(), BrainWorkspace, CONNECTION (+72 more)

### Community 17 - "index.ts"
Cohesion: 0.08
Nodes (40): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+32 more)

### Community 18 - "ref_node_crypto"
Cohesion: 0.14
Nodes (55): canonical(), checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume(), ResumeAdmission (+47 more)

### Community 19 - "jiraBinding"
Cohesion: 0.06
Nodes (79): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+71 more)

### Community 20 - "accept-stage-result.ts"
Cohesion: 0.09
Nodes (46): currentBoundWorker(), readBoundRecovery(), findingsBlock(), OPEN_FINDINGS_STOP, acceptStageResult(), openFindingsStop(), acceptConflictRepair(), approachApplies() (+38 more)

### Community 21 - "retired-completion.ts"
Cohesion: 0.12
Nodes (18): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion, digest (+10 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.06
Nodes (76): capabilityBlockedReviews(), latestReviews(), decidedFor(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts (+68 more)

### Community 23 - "implementation-recovery.ts"
Cohesion: 0.10
Nodes (38): PrerequisitesSchema, assertContinuationWorker(), continuationScope(), continuationWorktree(), continuationGuard(), BrainReadback, digest(), Ownership (+30 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (45): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+37 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (97): AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+89 more)

### Community 26 - "statusField"
Cohesion: 0.07
Nodes (68): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), laneWrite(), moveCardOnce(), hasLaneEffect() (+60 more)

### Community 27 - "publish-pr.ts"
Cohesion: 0.09
Nodes (35): commentAuthor(), validCardRead(), pushArguments(), assertExistingPublication(), ExistingPublicationConflict, assertDraftClaimHistory(), linkDraftIssue(), protectedOriginalClaim() (+27 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.07
Nodes (66): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+58 more)

### Community 29 - "incidents/routes.ts"
Cohesion: 0.08
Nodes (46): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+38 more)

### Community 30 - "requests.ts"
Cohesion: 0.07
Nodes (53): observePrerequisites(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+45 more)

### Community 31 - "ref_zod"
Cohesion: 0.14
Nodes (14): append(), DeployJournalView, DeployStepState, Entry, Header, Id, startDeployJournal(), Step (+6 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 33 - "github-check-selection.ts"
Cohesion: 0.14
Nodes (30): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+22 more)

### Community 34 - "incidents.ts"
Cohesion: 0.09
Nodes (43): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+35 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (47): dueSlackReread(), rereadUncertainSlack(), runningRevision(), settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot() (+39 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), MOVED_ON_HANDOFF (+48 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "jira-stage.ts"
Cohesion: 0.05
Nodes (68): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), parksInJira() (+60 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (56): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+48 more)

### Community 40 - "coordination.ts"
Cohesion: 0.06
Nodes (33): reconcileNoticeConfirmations(), savePickup(), dependencyCompletionKey(), deliverySource(), captureGitHubFailures(), completeNativeCheckpoint(), BrainFollowup, queueCheckpointRetry() (+25 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (74): disqualifiedPlacements, initialBacklogStatus(), withGitHubOperation(), GitHubMonitor, responseBody(), boardStatusIdentity(), Field, issueBoardValue() (+66 more)

### Community 42 - "digest"
Cohesion: 0.06
Nodes (51): ctoInputIdentityMatches(), ctoInputRecovered(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, createdContentSha256() (+43 more)

### Community 43 - "StageResult"
Cohesion: 0.04
Nodes (111): namedRepairIds(), afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+103 more)

### Community 44 - ".transaction"
Cohesion: 0.07
Nodes (52): featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement() (+44 more)

### Community 45 - "judge-resumes.ts"
Cohesion: 0.08
Nodes (32): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, judgeResumes(), JudgeResumesInput (+24 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.08
Nodes (55): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+47 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (60): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+52 more)

### Community 48 - "outbox.ts"
Cohesion: 0.07
Nodes (41): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, projectOutbox(), item(), syncOutbox() (+33 more)

### Community 49 - "run-accounting.ts"
Cohesion: 0.06
Nodes (51): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, codexHome() (+43 more)

### Community 50 - "vendor-issue.ts"
Cohesion: 0.08
Nodes (34): PublicationReceipt, GitHubIssuePublisher, number(), same(), normalized(), text, vendorFinding, VendorFinding (+26 more)

### Community 51 - "holdReason"
Cohesion: 0.05
Nodes (106): boardPreflightCandidate(), partialLocalCleanupCandidate(), continuationNativeReview(), brainImplementationCandidate(), implementationRecoveryCandidate(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate() (+98 more)

### Community 52 - "transition-readback.ts"
Cohesion: 0.12
Nodes (29): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+21 more)

### Community 53 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 54 - "knowledge.ts"
Cohesion: 0.06
Nodes (42): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, BRAIN_SCOPE, SUBJECT (+34 more)

### Community 55 - "state-parts.ts"
Cohesion: 0.14
Nodes (19): project, [projectId, jobId, ...extra], assessmentSubject(), privateInventory(), systemClock, readSavedState(), LARGE_KEY_CHARS, plain() (+11 more)

### Community 56 - "enrollment-gate.ts"
Cohesion: 0.28
Nodes (17): compatible(), issueKey(), validatePrerequisites(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight() (+9 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.05
Nodes (73): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+65 more)

### Community 58 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (26): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+18 more)

### Community 59 - "app-config.ts"
Cohesion: 0.14
Nodes (25): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+17 more)

### Community 60 - "hasUncertainEffects"
Cohesion: 0.04
Nodes (106): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+98 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (42): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+34 more)

### Community 62 - "sanitizeObject"
Cohesion: 0.08
Nodes (44): githubPRDescription(), archiveOldReports(), RETAINED_REPORTS, AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+36 more)

### Community 63 - "jira-azure/issue-publication.ts"
Cohesion: 0.10
Nodes (17): assertEnrollable(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assignment, contentSchema() (+9 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (60): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+52 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.12
Nodes (32): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+24 more)

### Community 66 - "writer-admission.ts"
Cohesion: 0.19
Nodes (27): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+19 more)

### Community 67 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (38): maintenancePolicies(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark (+30 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.10
Nodes (38): bindLegacyRetries(), LEGACY_LIMIT, baselined(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences(), clip() (+30 more)

### Community 69 - "features.ts"
Cohesion: 0.09
Nodes (40): FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+32 more)

### Community 70 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (36): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+28 more)

### Community 71 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (23): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+15 more)

### Community 72 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (31): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+23 more)

### Community 73 - "TicketJob"
Cohesion: 0.03
Nodes (147): writerRestartInstruction(), removeAdoptedClone(), assertDeliveryMayMutate(), HarnessControl, harnessDelivers(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE (+139 more)

### Community 74 - "ownedPath"
Cohesion: 0.12
Nodes (35): assessOriginal(), privatePath(), readOriginalWriter(), inventory(), readArtifact(), requireProof(), activationAuditResponseSchema(), ActivationAuditSchema (+27 more)

### Community 75 - "demand-facts.ts"
Cohesion: 0.15
Nodes (16): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), clip(), MISSED_QUERY_LIMIT (+8 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (45): quotaLinkedPR(), openPullInventory(), openPulls(), sharedPullInventory(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record (+37 more)

### Community 77 - "Role"
Cohesion: 0.10
Nodes (45): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), QualifyEntry, assertSavedTrial() (+37 more)

### Community 78 - "ref_node_sqlite"
Cohesion: 0.15
Nodes (32): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+24 more)

### Community 79 - "deploy.ts"
Cohesion: 0.12
Nodes (43): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, abandon(), advance(), DeployContext, DeployTimings (+35 more)

### Community 80 - "route-activation.ts"
Cohesion: 0.14
Nodes (31): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+23 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 82 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (33): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure() (+25 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.08
Nodes (44): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), CorrectionInput, CorrectionOutcome, assertCorrectionCheckout() (+36 more)

### Community 84 - "review-advisories.ts"
Cohesion: 0.48
Nodes (6): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories()

### Community 85 - "work.ts"
Cohesion: 0.07
Nodes (40): retryableMarkerStop(), ReviewWait, admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress() (+32 more)

### Community 86 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (29): NOT_LANDED_SETTLE_MS, captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress() (+21 more)

### Community 87 - "investigations/ledger.ts"
Cohesion: 0.10
Nodes (35): replacedReadback(), finishSupersededReadback(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint() (+27 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.07
Nodes (35): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+27 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.16
Nodes (14): PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 90 - "ServiceHealthPanel.tsx"
Cohesion: 0.15
Nodes (22): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), blockedSummary(), itAgent(), itDiagnostics() (+14 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - "Outbox.tsx"
Cohesion: 0.09
Nodes (23): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+15 more)

### Community 93 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 94 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (30): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+22 more)

### Community 95 - "github-readiness.ts"
Cohesion: 0.19
Nodes (20): publishedClosingIssues(), MISSING_NATIVE_LINK, approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge() (+12 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "request.ts"
Cohesion: 0.14
Nodes (38): assertAutomationEffects(), belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf() (+30 more)

### Community 98 - "accessibility-sources.ts"
Cohesion: 0.15
Nodes (27): defaultPickupStatus(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding() (+19 more)

### Community 99 - "assign-unowned-issue.ts"
Cohesion: 0.19
Nodes (19): boundDashboard(), dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard(), pinCourierAccount() (+11 more)

### Community 100 - "cost-ledger.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 101 - "validate-stage.ts"
Cohesion: 0.20
Nodes (15): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+7 more)

### Community 102 - "handsOff"
Cohesion: 0.07
Nodes (80): backlogPromotionActionFields(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+72 more)

### Community 103 - "service-health.ts"
Cohesion: 0.12
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), PROJECT_BINDINGS, providers (+15 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 105 - "quota-writer-attribution.ts"
Cohesion: 0.25
Nodes (13): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+5 more)

### Community 106 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (19): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine (+11 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "bounded-session-refresh.ts"
Cohesion: 0.50
Nodes (4): refreshUntilComplete(), refreshWithin(), SESSION_COMPLETE_WAIT, SESSION_READ_WAIT

### Community 110 - "spawn-command.ts"
Cohesion: 0.15
Nodes (20): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), inactivityWatch(), At, Errno, errno(), GroupInventory (+12 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "http/context.ts"
Cohesion: 0.16
Nodes (8): ITSpecialist, ServiceContext, OfficeConfigInputs, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 113 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.09
Nodes (6): QuestionNotifications, CommittedBrain, InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 115 - "projects.ts"
Cohesion: 0.06
Nodes (63): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), goalEvidencePath(), CmsSourceHandoffPolicy (+55 more)

### Community 116 - "control-store.ts"
Cohesion: 0.22
Nodes (7): applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 118 - "shared.ts"
Cohesion: 0.04
Nodes (83): ConversationRetry, NOT_AT_TARGET, reconcileOrdinaryLaneWrite(), LaneOperation, originalBoardWrite(), settleOriginalBoard(), CARD_STATUS_QUERY, cardFieldValuesFrom() (+75 more)

### Community 119 - "assignment-poll.ts"
Cohesion: 0.09
Nodes (38): currentOutbox(), refreshBacklogPromotionOutbox(), retryCandidateCleanup(), BACKLOG_PROMOTION, promotionEffects(), rejectStalePromotions(), reconcileBacklogPromotions(), confirmedGone() (+30 more)

### Community 120 - "original-git.ts"
Cohesion: 0.15
Nodes (33): Classification, fetchMissingTips(), hasCommit(), isSha(), Options, originalGit(), shallowBoundaries(), unreadable() (+25 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 122 - "notifications.ts"
Cohesion: 0.06
Nodes (41): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+33 more)

### Community 123 - "pr-conversation-comment.ts"
Cohesion: 0.24
Nodes (12): REBASE, rebaseArgs(), rebaseComment(), checkedBox(), readBackRedo(), Execute, postPrComment(), prCommentArgs() (+4 more)

### Community 124 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 125 - "transport.ts"
Cohesion: 0.08
Nodes (38): auditGhOptions, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity (+30 more)

### Community 126 - "recover-it-handoff.ts"
Cohesion: 0.26
Nodes (19): finishLegacyItReadback(), pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff() (+11 more)

### Community 128 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "security.ts"
Cohesion: 0.12
Nodes (18): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+10 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "engine.ts"
Cohesion: 0.05
Nodes (37): noQuotaHold, ResumeProject, az(), correlatedBuild(), checkMail(), drainMail(), requestMail(), enableNightly() (+29 more)

### Community 134 - "follow-production.ts"
Cohesion: 0.15
Nodes (22): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+14 more)

### Community 135 - "qa/assignment.ts"
Cohesion: 0.11
Nodes (28): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+20 more)

### Community 136 - "http/commands.ts"
Cohesion: 0.11
Nodes (29): configureNotices(), noticeState(), retryRecipientLookup(), requeueWaitedImplement(), normalizeStatement(), baselineLearning(), configureKnowledge(), declineLessonIssue() (+21 more)

### Community 137 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 138 - "postProofComment"
Cohesion: 0.53
Nodes (9): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId(), readProofComment() (+1 more)

### Community 139 - ".now"
Cohesion: 0.16
Nodes (6): Clock, checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, startMeasurement(), WorkOutcome

### Community 140 - "time-readback.ts"
Cohesion: 0.21
Nodes (9): hoursReadbackPending(), Ledger, Read, TimeLedger, missedSinceVerified(), Readback, READBACK_INTERVAL_MS, readBackTime() (+1 more)

### Community 141 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "DeploymentFence"
Cohesion: 0.19
Nodes (9): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+1 more)

### Community 144 - "run.ts"
Cohesion: 0.10
Nodes (28): failureOutranks(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, investigationHeld(), INVOCATION_SOURCE_REFS (+20 more)

### Community 145 - "Execute"
Cohesion: 0.29
Nodes (4): HistoryBudget, ClassifyInput, moveBranch(), Execute

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 150 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 151 - "GitHubOperations"
Cohesion: 0.33
Nodes (4): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint()

### Community 152 - "time-ledger.ts"
Cohesion: 0.25
Nodes (13): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, clearUnsent(), dueUnsent(), markUnsent() (+5 more)

### Community 153 - "owned-artifact.ts"
Cohesion: 0.23
Nodes (10): ghConfigIsCurrent(), BoundedBytes, byteIdentity(), done(), readBoundedBytesNoFollowSync(), readBoundedNoFollow(), reasonOf(), BinaryFileIdentity (+2 more)

### Community 154 - "jira-attempts.ts"
Cohesion: 0.14
Nodes (19): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+11 more)

### Community 155 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 156 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (36): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+28 more)

### Community 157 - "command"
Cohesion: 0.07
Nodes (46): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+38 more)

### Community 158 - "source-review-boundary.ts"
Cohesion: 0.16
Nodes (20): sourceGap, coverage, sourceMarker, accessibilitySources(), dailyCheckpointRoute(), Project, assertSourceReviewCommand(), contains() (+12 more)

### Community 159 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 160 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 161 - "owner-step-items.ts"
Cohesion: 0.27
Nodes (8): OwnerStepItem, ownerStepItems(), signIn(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps(), Step, OwnerSteps

### Community 162 - "delivery-task.ts"
Cohesion: 0.28
Nodes (9): APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), suppliedInstructionsBlock(), DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), compactSteps(), suppliedReviewHistory() (+1 more)

### Community 163 - "verify-covered-alert.ts"
Cohesion: 0.22
Nodes (6): [id, job, ...extra], project, file, project, root, projectById()

### Community 164 - "codex-rollout.ts"
Cohesion: 0.33
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 165 - "applyCorrection"
Cohesion: 0.30
Nodes (12): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), applyCorrection() (+4 more)

### Community 166 - "cms-handoff/ledger.ts"
Cohesion: 0.11
Nodes (32): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+24 more)

### Community 167 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "audit.ts"
Cohesion: 0.07
Nodes (52): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+44 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 174 - "detail-html.cjs"
Cohesion: 0.36
Nodes (5): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 175 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 176 - "connectWith"
Cohesion: 0.33
Nodes (6): twgProfile(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 177 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 178 - "write-boundary.ts"
Cohesion: 0.12
Nodes (25): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+17 more)

### Community 179 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 180 - "office-time.ts"
Cohesion: 0.06
Nodes (53): clockOptions, day, Instant, milliseconds, minutes, officeDate(), seconds, lessonDecisionState() (+45 more)

### Community 181 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (19): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages() (+11 more)

### Community 182 - "pre-tool-vendor-readback.ts"
Cohesion: 0.08
Nodes (49): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+41 more)

### Community 183 - "admit-improvement.ts"
Cohesion: 0.15
Nodes (22): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementIntakeGate(), improvementManifest() (+14 more)

### Community 184 - "resume-outcome.ts"
Cohesion: 0.10
Nodes (29): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+21 more)

### Community 186 - "exit-failure.ts"
Cohesion: 0.60
Nodes (3): exitFailure(), MONTHS, providerLimit()

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 189 - "marker-adoption.ts"
Cohesion: 0.19
Nodes (18): readQuotaCandidate(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+10 more)

### Community 190 - "retire-backlogged.ts"
Cohesion: 0.10
Nodes (31): initialBacklog(), initialManualStart(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+23 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "dependabot-tracker-timeline.ts"
Cohesion: 0.23
Nodes (12): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+4 more)

### Community 194 - ".emit"
Cohesion: 0.08
Nodes (33): reconcileConversation(), recoverCTOInput(), queueAttestedMetadataReview(), enqueueMetadataRecovery(), reconcilePublishedDraftConflict(), laneRefusal, retryCaseLaneReadback(), commit (+25 more)

### Community 195 - "restart-writer.ts"
Cohesion: 0.11
Nodes (37): quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+29 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 198 - "original-cache.ts"
Cohesion: 0.24
Nodes (10): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries() (+2 more)

### Community 201 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 211 - "discovery-recovery.ts"
Cohesion: 0.27
Nodes (10): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership, rawHash() (+2 more)

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `owner-merged-stopped.ts`, `ref_node_path`, `digest`, `.getEffect`, `HistoryRefusal`, `agents.ts`, `lesson-selection.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `board-preflight.ts`, `worker-runtime.ts`, `decide-review.ts`, `sanitize`, `index.ts`, `ref_node_crypto`, `jiraBinding`, `accept-stage-result.ts`, `retired-completion.ts`, `stopped-record.ts`, `implementation-recovery.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `statusField`, `publish-pr.ts`, `scheduled-captures.ts`, `requests.ts`, `scheduled-work.ts`, `blocker-followups.ts`, `jira-stage.ts`, `source-review-evidence.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `digest`, `StageResult`, `.transaction`, `judge-resumes.ts`, `cms-handoff/capture.ts`, `outbox.ts`, `run-accounting.ts`, `vendor-issue.ts`, `holdReason`, `transition-readback.ts`, `state-parts.ts`, `enrollment-gate.ts`, `identity-runtime.ts`, `hasUncertainEffects`, `sanitizeObject`, `jira-azure/issue-publication.ts`, `scheduled-captures.ts`, `writer-admission.ts`, `maintenance/maintenance.ts`, `record-trigger.ts`, `ticket-evidence.ts`, `TicketJob`, `ownedPath`, `demand-facts.ts`, `Role`, `ref_node_sqlite`, `route-activation.ts`, `ticket-evidence.ts`, `marker-correction.ts`, `review-advisories.ts`, `work.ts`, `cost-ledger.ts`, `investigations/ledger.ts`, `daily-cto.ts`, `scheduler.ts`, `ServiceHealthPanel.tsx`, `indeterminate`, `weekly-rollup.ts`, `github-readiness.ts`, `request.ts`, `accessibility-sources.ts`, `assign-unowned-issue.ts`, `cost-ledger.ts`, `validate-stage.ts`, `handsOff`, `controller-runtime.ts`, `session-bridge.ts`, `session-context-client.ts`, `control-store.ts`, `assignment-poll.ts`, `original-git.ts`, `notifications.ts`, `pr-conversation-comment.ts`, `transport.ts`, `recover-it-handoff.ts`, `state-parts.ts`, `time-scope.ts`, `session-bridge.ts`, `engine.ts`, `follow-production.ts`, `http/commands.ts`, `.now`, `time-readback.ts`, `run.ts`, `Execute`, `GitHubOperations`, `time-ledger.ts`, `jira-attempts.ts`, `readiness/failed-check-diagnosis.ts`, `command`, `source-review-boundary.ts`, `delivery-task.ts`, `cms-handoff/ledger.ts`, `audit.ts`, `telemetry/report.ts`, `write-boundary.ts`, `sign-in-unpark.ts`, `pre-tool-vendor-readback.ts`, `admit-improvement.ts`, `marker-adoption.ts`, `retire-backlogged.ts`, `dependabot-tracker-timeline.ts`, `.emit`, `restart-writer.ts`, `discovery-recovery.ts`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.05049580472921434 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `.getEffect`, `session-bridge.ts`, `engine.ts`, `agents.ts`, `lesson-selection.ts`, `http/commands.ts`, `time-readback.ts`, `worker-runtime.ts`, `index.ts`, `jiraBinding`, `retired-completion.ts`, `implementation-recovery.ts`, `GitHubOperations`, `time-ledger.ts`, `statusField`, `publish-pr.ts`, `scheduled-captures.ts`, `incidents/routes.ts`, `requests.ts`, `command-registry.ts`, `verify-covered-alert.ts`, `cms-handoff/ledger.ts`, `source-review-evidence.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `digest`, `StageResult`, `.transaction`, `deploy-command.ts`, `cms-handoff/capture.ts`, `connectWith`, `vendor-issue.ts`, `transition-readback.ts`, `pre-tool-vendor-readback.ts`, `admit-improvement.ts`, `call-scope.ts`, `identity-runtime.ts`, `hasUncertainEffects`, `deploy-plan.ts`, `retire-backlogged.ts`, `jira-azure/issue-publication.ts`, `sanitizeObject`, `.emit`, `restart-writer.ts`, `maintenance/maintenance.ts`, `source-scan-archive.ts`, `ticket-evidence.ts`, `TicketJob`, `ref_node_sqlite`, `deploy.ts`, `marker-correction.ts`, `cost-ledger.ts`, `weekly-rollup.ts`, `github-readiness.ts`, `accessibility-sources.ts`, `validate-stage.ts`, `service-health.ts`, `controller-runtime.ts`, `session-bridge.ts`, `shared.ts`, `original-git.ts`, `notifications.ts`, `pr-conversation-comment.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.05039559683522532 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `owner-merged-stopped.ts`, `ref_node_path`, `digest`, `.getEffect`, `HistoryRefusal`, `OfficeSnapshot`, `run-retrospective.ts`, `board-preflight.ts`, `officeTime`, `worker-runtime.ts`, `decide-review.ts`, `sanitize`, `App.tsx`, `ref_node_crypto`, `accept-stage-result.ts`, `stopped-record.ts`, `implementation-recovery.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `statusField`, `publish-pr.ts`, `readiness/failed-check-diagnosis.ts`, `requests.ts`, `github-check-selection.ts`, `delivery-task.ts`, `scheduled-work.ts`, `coordination.ts`, `audit.ts`, `StageResult`, `outbox.ts`, `holdReason`, `sign-in-unpark.ts`, `call-scope.ts`, `hasUncertainEffects`, `marker-adoption.ts`, `retire-backlogged.ts`, `writer-admission.ts`, `restart-writer.ts`, `record-trigger.ts`, `ownedPath`, `recovery-read-scope.ts`, `marker-correction.ts`, `review-advisories.ts`, `discovery-recovery.ts`, `scheduler.ts`, `github-readiness.ts`, `request.ts`, `cost-ledger.ts`, `validate-stage.ts`, `handsOff`, `shared.ts`, `original-git.ts`, `notifications.ts`, `transport.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `.getEffect` be split into smaller, more focused modules?**
  _Cohesion score 0.04268456375838926 - nodes in this community are weakly interconnected._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05251232840197254 - nodes in this community are weakly interconnected._