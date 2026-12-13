# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1889 files · ~856,256 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10563 nodes · 48992 edges · 218 communities (209 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1507 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ea5c6e32`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workKey
- deliveryInputSha256
- checkpoint-completion.ts
- TicketJob
- officeTime
- draft-provenance.ts
- index.tsx
- OfficeSnapshot
- recover-it-handoff.ts
- coordination-pump.ts
- vendor-issue.ts
- features.ts
- repair-activation.ts
- marker-correction.ts
- handsOff
- deploy.ts
- project-graphql.ts
- routing.ts
- decide-review.ts
- call-scope.ts
- request.ts
- run-retrospective.ts
- App.tsx
- MapView.tsx
- publish-pr.ts
- harnessDelivers
- record-trigger.ts
- metadata-recheck-cards.ts
- daily-cto.ts
- .activeClaims
- follow-operations.ts
- api-routes.ts
- display-check.ts
- ticket-stage-runner.ts
- ref_node_sqlite
- readBoundedBytesNoFollowSync
- recovery-read-scope.ts
- index.ts
- requireProof
- stopped-record.ts
- delivery-retry.ts
- follow-checkpoint.ts
- judge-resumes.ts
- .transaction
- assignment-poll.ts
- .getEffect
- Engine
- write-boundary.ts
- investigations/ledger.ts
- agents.ts
- Store
- redactEvidence
- setup-stop-cap.ts
- tracking-issue.ts
- maintenance/maintenance.ts
- pr-observation-graphql.ts
- brain/reader.ts
- pre-tool-command-inventory.py
- jiraBinding
- cms-handoff/capture.ts
- .emit
- outbox.ts
- scheduled-captures.ts
- resume-arrivals.ts
- scheduled-captures.ts
- ref_node_crypto
- failed-native-archive.ts
- command
- scheduled-work.ts
- state-parts.ts
- Ticket
- trial-comment.ts
- stage-prompts.ts
- cx
- marker-correction-task.ts
- state-parts.ts
- http/commands.ts
- blocker-followups.ts
- OfficeProject
- repair-freeze.ts
- Role
- credential-spans.ts
- automated-publication.ts
- trial-proof.ts
- work.ts
- observed.ts
- follow-worker.ts
- engine.ts
- SoundPlayer
- covered-alert/observe.ts
- source-review-evidence.ts
- it-specialist.ts
- store/effects.ts
- offices.ts
- retire-backlogged.ts
- repair-selection.ts
- jira-attempts.ts
- jira-azure/issue-publication.ts
- file-lesson-issue.ts
- classify-marked-commits.ts
- intent.ts
- projectPolicy
- Coordinator
- deploy-plan.ts
- model-routes.ts
- readiness/failed-check-diagnosis.ts
- qa/assignment.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- routing.cjs
- cost-ledger.ts
- follow-production.ts
- ref_node_fs
- telemetry.ts
- jira-time.ts
- ref_node_child_process
- audit-plan-candidates.cjs
- observe-github-merges.ts
- automation-merge.ts
- Inspector.tsx
- session-context-client.ts
- session-bridge.ts
- merge-wiki-sync.cjs
- transport.ts
- shared.ts
- retire-bot-closed-pr.ts
- sign-in-unpark.ts
- enrollment-gate.ts
- on-merge-sync.cjs
- poll-timings.ts
- history-budget.ts
- GitHubDelivery
- harness-baseline.ts
- QuestionStepper.tsx
- original-git.ts
- accessibility-sources.ts
- projects.ts
- marker-adoption.ts
- process.ts
- viewer.js
- provider-evidence.ts
- poll-timings.ts
- session-context-file.ts
- notifications.ts
- TelemetryPanel.tsx
- archive-plan.cjs
- session-scope.ts
- scheduler.ts
- session-context-file.ts
- repoRoot
- goal-reviews.ts
- replay.ts
- pnpm-age-violation.ts
- session-scope.ts
- timed-statements.ts
- audit.ts
- recorded-gh-command.ts
- DeploymentFence
- commit-object.ts
- cms-source-coverage.ts
- push-credentials.ts
- failed-native-files.ts
- security.ts
- plans.cjs
- recover-source-scan.ts
- launch-profile.ts
- pr-conversation-comment.ts
- wiki-check.ts
- sha
- advance-recovery.ts
- reconcile-merges.cjs
- worker-runtime.ts
- telemetry/report.ts
- original-cache.ts
- reconcile-merges.cjs
- time-ledger.ts
- EffectIntent
- pre-push-boundary.ts
- release-marker-policy.ts
- resume-control.ts
- project-settings-summary.ts
- vendor-readback-action.ts
- GitHubOperations
- proof-comment.ts
- OfficeSnapshot
- closeout-supervision-proof.ts
- repair-tip.ts
- repair-routes.ts
- compare-handoffs.ts
- statusField
- source-comparison-packet.ts
- repair-session-receipt.ts
- ref_zod
- serve-graph.cjs
- connectWith
- candidate-build.ts
- command-registry.ts
- validate_pr_body.cjs
- sealed-source-capture.ts
- reuse-quality.mjs
- claude-session-inventory.ts
- ProjectProgress
- routing.js
- cost-totals.ts
- evidence-text.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- session-snapshot-cleanup.ts
- JiraWorklogTransport
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 727 edges
2. `TicketJob` - 408 edges
3. `digest()` - 323 edges
4. `command()` - 225 edges
5. `GitHubDelivery` - 217 edges
6. `holdReason()` - 187 edges
7. `currentAssignment()` - 168 edges
8. `workKey()` - 157 edges
9. `OfficeSnapshot` - 156 edges
10. `StageResult` - 146 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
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

## Communities (218 total, 9 thin omitted)

### Community 0 - "workKey"
Cohesion: 0.03
Nodes (238): readBoundResult(), inspect(), assessOriginal(), privatePath(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+230 more)

### Community 1 - "deliveryInputSha256"
Cohesion: 0.05
Nodes (80): notOwned(), resumeProviderReviews(), APPROACH_GUIDANCE, nextJobStage(), mergedByOwner(), observe(), harnessMergeAttempted(), mergedByOfficeBot() (+72 more)

### Community 2 - "checkpoint-completion.ts"
Cohesion: 0.11
Nodes (22): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp() (+14 more)

### Community 3 - "TicketJob"
Cohesion: 0.05
Nodes (112): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult() (+104 more)

### Community 4 - "officeTime"
Cohesion: 0.06
Nodes (128): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+120 more)

### Community 5 - "draft-provenance.ts"
Cohesion: 0.20
Nodes (18): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+10 more)

### Community 6 - "index.tsx"
Cohesion: 0.05
Nodes (89): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), reconcile(), authors (+81 more)

### Community 7 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (92): packageAgeDetail(), withoutPackageAgeDetail(), WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction() (+84 more)

### Community 8 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 9 - "coordination-pump.ts"
Cohesion: 0.10
Nodes (46): reconcileNoticeConfirmations(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+38 more)

### Community 10 - "vendor-issue.ts"
Cohesion: 0.07
Nodes (43): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), GitHubIssuePublisher, number() (+35 more)

### Community 11 - "features.ts"
Cohesion: 0.07
Nodes (62): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+54 more)

### Community 12 - "repair-activation.ts"
Cohesion: 0.06
Nodes (80): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+72 more)

### Community 13 - "marker-correction.ts"
Cohesion: 0.12
Nodes (32): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+24 more)

### Community 14 - "handsOff"
Cohesion: 0.06
Nodes (91): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), admit(), admitReadyCards(), IntakeContext, WAIT_STATUSES, automaticLane(), firstBacklog() (+83 more)

### Community 15 - "deploy.ts"
Cohesion: 0.06
Nodes (84): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+76 more)

### Community 16 - "project-graphql.ts"
Cohesion: 0.07
Nodes (89): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+81 more)

### Community 17 - "routing.ts"
Cohesion: 0.12
Nodes (20): accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota() (+12 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.03
Nodes (169): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), writerRestartInstruction(), findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job (+161 more)

### Community 19 - "call-scope.ts"
Cohesion: 0.05
Nodes (66): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+58 more)

### Community 20 - "request.ts"
Cohesion: 0.19
Nodes (25): retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE, readBackRequests() (+17 more)

### Community 21 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (70): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+62 more)

### Community 22 - "App.tsx"
Cohesion: 0.05
Nodes (59): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+51 more)

### Community 23 - "MapView.tsx"
Cohesion: 0.03
Nodes (102): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+94 more)

### Community 24 - "publish-pr.ts"
Cohesion: 0.08
Nodes (52): HarnessControl, withHarnessWork(), retryRead(), runHarnessStage(), harnessStageResult(), receipt(), Check, harnessChecks() (+44 more)

### Community 25 - "harnessDelivers"
Cohesion: 0.07
Nodes (56): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), assertDeliveryMayMutate(), harnessDelivers() (+48 more)

### Community 26 - "record-trigger.ts"
Cohesion: 0.07
Nodes (71): bindLegacyRetries(), LEGACY_LIMIT, learningDigest(), improvementIntakeGate(), recordLearningOpportunity(), baselined(), baselineLearning(), currentTerminalCandidates() (+63 more)

### Community 27 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (82): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), effectiveParkPickup(), REVIEWABLE, activeMetadataPark() (+74 more)

### Community 28 - "daily-cto.ts"
Cohesion: 0.06
Nodes (46): expireLearningPackets(), packetReferences(), Input, BRAIN_SCOPE, Kind, RetrospectiveResult, RetrospectiveResultSchema, RollupResult (+38 more)

### Community 29 - ".activeClaims"
Cohesion: 0.06
Nodes (57): recoverCTOInput(), pendingQuotaWriter(), unreplayableQuotaWriter(), pendingCoveredBinding(), deliveryAdmission(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility() (+49 more)

### Community 30 - "follow-operations.ts"
Cohesion: 0.07
Nodes (57): authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive(), Publication (+49 more)

### Community 31 - "api-routes.ts"
Cohesion: 0.11
Nodes (29): respond(), implementationPreview(), implementationContinuationRoute(), goalHistory(), GoalInput, saveGoal(), apiRoute(), RequestContext (+21 more)

### Community 32 - "display-check.ts"
Cohesion: 0.06
Nodes (70): ActionFact, ActionFactSchema, actionFacts(), ActionStores, currentContract(), Finding, finding(), readback (+62 more)

### Community 33 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (77): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+69 more)

### Community 34 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (59): project, backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+51 more)

### Community 35 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (57): publishDurable(), writeDurableIfAbsent(), restoreInventory(), approvedReview(), approvedTargets(), checked(), digest, document (+49 more)

### Community 36 - "recovery-read-scope.ts"
Cohesion: 0.08
Nodes (43): quotaLinkedPR(), openPullInventory(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadEvidence, RecoveryReadGap (+35 more)

### Community 37 - "index.ts"
Cohesion: 0.07
Nodes (26): close(), config, itSpecialist, loadedRevision, offices, releaseLock, server, serviceHealth (+18 more)

### Community 38 - "requireProof"
Cohesion: 0.10
Nodes (55): OPERATOR_LOGIN, currentWriteCredential(), OFFICE_REPOSITORY, BranchQuality, branchQuality(), Candidate, completedJobs(), latest() (+47 more)

### Community 39 - "stopped-record.ts"
Cohesion: 0.07
Nodes (63): capabilityBlockedReviews(), latestReviews(), decidedFor(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck (+55 more)

### Community 40 - "delivery-retry.ts"
Cohesion: 0.06
Nodes (79): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+71 more)

### Community 41 - "follow-checkpoint.ts"
Cohesion: 0.04
Nodes (82): file, folder, logs, root, displayEnabled(), Loaded, stat(), ObservedIncident (+74 more)

### Community 42 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (42): absent(), IncidentChange, IncidentLedger, isOpen(), admitRepairWaits(), Covered, COVERING, expiryEvent() (+34 more)

### Community 43 - ".transaction"
Cohesion: 0.10
Nodes (34): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), confirmBrief() (+26 more)

### Community 44 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (80): noticeState(), queueMergeNotice(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+72 more)

### Community 45 - ".getEffect"
Cohesion: 0.08
Nodes (52): activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard(), settleNotLanded(), CARD_ADD_RETRY_MS, cardAdd() (+44 more)

### Community 46 - "Engine"
Cohesion: 0.08
Nodes (12): MergeNotifications, ResumeProject, assignProducedIssue(), ProducedIssue, Result, readBackRepairAssignments(), repairInPickupLane(), candidateOwner() (+4 more)

### Community 47 - "write-boundary.ts"
Cohesion: 0.07
Nodes (45): appJwt(), base64url(), signingKey(), AppKeySource, AppOnly, executeAppOnly(), OriginalApp, requireIssuer() (+37 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (49): failureOutranks(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests() (+41 more)

### Community 49 - "agents.ts"
Cohesion: 0.03
Nodes (106): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE (+98 more)

### Community 50 - "Store"
Cohesion: 0.04
Nodes (96): outputs, actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject() (+88 more)

### Community 51 - "redactEvidence"
Cohesion: 0.10
Nodes (46): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, mailboxFreeze(), details(), frozenKey() (+38 more)

### Community 52 - "setup-stop-cap.ts"
Cohesion: 0.11
Nodes (27): capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted, SETUP_STOP_CAP (+19 more)

### Community 53 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (72): Execute, coveredIssueReadback(), closure(), comment(), coveredSubjects(), readBackOrThrow(), AdmissionOwners, AlertIssue (+64 more)

### Community 54 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (44): qualify(), maintenancePolicies(), captureLearning(), captureMaintenanceStep(), sourceReview(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+36 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.06
Nodes (58): withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, githubPRDescription(), ChildRequest (+50 more)

### Community 56 - "brain/reader.ts"
Cohesion: 0.09
Nodes (22): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+14 more)

### Community 57 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 58 - "jiraBinding"
Cohesion: 0.09
Nodes (62): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+54 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (38): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+30 more)

### Community 60 - ".emit"
Cohesion: 0.05
Nodes (66): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+58 more)

### Community 61 - "outbox.ts"
Cohesion: 0.07
Nodes (44): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, projectOutbox() (+36 more)

### Community 62 - "scheduled-captures.ts"
Cohesion: 0.10
Nodes (70): admissionBlocker(), intakeControls(), IntakeRequest, automaticPickupStatus(), promotionWait(), createFeature(), discoveryPrompt(), assertEnrollable() (+62 more)

### Community 63 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (72): coveredAuthority(), compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites(), canonical(), DISPLAY_PROBE (+64 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.05
Nodes (91): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+83 more)

### Community 65 - "ref_node_crypto"
Cohesion: 0.11
Nodes (33): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+25 more)

### Community 66 - "failed-native-archive.ts"
Cohesion: 0.10
Nodes (37): harperReviewed(), maintenanceAction(), coveredMaintenanceStop(), nativeReadbackOwner(), changed(), duringOriginalWork(), held(), isNativeRecoveryStage() (+29 more)

### Community 67 - "command"
Cohesion: 0.04
Nodes (92): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+84 more)

### Community 68 - "scheduled-work.ts"
Cohesion: 0.05
Nodes (66): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+58 more)

### Community 69 - "state-parts.ts"
Cohesion: 0.12
Nodes (19): redactedText(), APPENDED_TABLE, comparableRow(), START_EVENT_KINDS, START_STATE_SHAPES, withoutStartValue(), withoutStartValues(), LARGE_KEY_CHARS (+11 more)

### Community 70 - "Ticket"
Cohesion: 0.07
Nodes (35): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), carriedNotRepeated(), changeScopeNote() (+27 more)

### Community 71 - "trial-comment.ts"
Cohesion: 0.10
Nodes (43): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), QualifyEntry, assertSavedTrial() (+35 more)

### Community 72 - "stage-prompts.ts"
Cohesion: 0.12
Nodes (24): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+16 more)

### Community 73 - "cx"
Cohesion: 0.07
Nodes (64): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+56 more)

### Community 74 - "marker-correction-task.ts"
Cohesion: 0.14
Nodes (25): assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep, runMarkerCorrection(), startWorking() (+17 more)

### Community 75 - "state-parts.ts"
Cohesion: 0.20
Nodes (21): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), comparableOrder(), startEvent() (+13 more)

### Community 76 - "http/commands.ts"
Cohesion: 0.10
Nodes (27): configureNotices(), DiscoveryResumeInput, requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence (+19 more)

### Community 77 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (51): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+43 more)

### Community 78 - "OfficeProject"
Cohesion: 0.07
Nodes (54): IntakeView, az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR (+46 more)

### Community 79 - "repair-freeze.ts"
Cohesion: 0.12
Nodes (34): quotaEffects(), readQuotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+26 more)

### Community 80 - "Role"
Cohesion: 0.07
Nodes (46): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+38 more)

### Community 81 - "credential-spans.ts"
Cohesion: 0.06
Nodes (66): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+58 more)

### Community 82 - "automated-publication.ts"
Cohesion: 0.15
Nodes (21): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, scope, withWriteCredential() (+13 more)

### Community 83 - "trial-proof.ts"
Cohesion: 0.11
Nodes (42): keychainKeySource(), fetchTransport(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile() (+34 more)

### Community 84 - "work.ts"
Cohesion: 0.06
Nodes (51): Admission, boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof() (+43 more)

### Community 85 - "observed.ts"
Cohesion: 0.05
Nodes (97): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), commit(), positiveProviderId(), workflowComparison(), assessments() (+89 more)

### Community 86 - "follow-worker.ts"
Cohesion: 0.14
Nodes (23): DISPLAY_TEST, displayProposalPrompt(), accountHeld(), diagnosis, DiagnosisEvidence, evidenceIdentity, evidenceResponse, followWorker() (+15 more)

### Community 87 - "engine.ts"
Cohesion: 0.16
Nodes (21): noQuotaHold, enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail() (+13 more)

### Community 89 - "covered-alert/observe.ts"
Cohesion: 0.05
Nodes (87): [id, job, ...extra], project, assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), matchesCoveredCloseIntent() (+79 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (51): BaselineClaim, readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue, checkedScope (+43 more)

### Community 91 - "it-specialist.ts"
Cohesion: 0.22
Nodes (10): heldFor(), recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist, ownAzureCheck(), delays, recoverAttempt() (+2 more)

### Community 92 - "store/effects.ts"
Cohesion: 0.14
Nodes (11): TrialProvider, RepairAction, Bot, Access, repairPublisher(), RepairTransport, Request, EffectReadback (+3 more)

### Community 93 - "offices.ts"
Cohesion: 0.06
Nodes (28): ConversationRetry, reconcileConversation(), QuestionNotifications, knowledgeSnapshot(), leadershipContext(), expireLessons(), expiring(), graduateLessons() (+20 more)

### Community 94 - "retire-backlogged.ts"
Cohesion: 0.11
Nodes (30): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+22 more)

### Community 95 - "repair-selection.ts"
Cohesion: 0.12
Nodes (22): codexLogin(), evidence(), repairAvailability(), RepairQualification, RepairSessionInput, RepairPolicy, RepairRoute, accountIsCurrent() (+14 more)

### Community 96 - "jira-attempts.ts"
Cohesion: 0.12
Nodes (23): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+15 more)

### Community 97 - "jira-azure/issue-publication.ts"
Cohesion: 0.12
Nodes (12): JiraFeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode() (+4 more)

### Community 98 - "file-lesson-issue.ts"
Cohesion: 0.07
Nodes (72): writerRefused(), writerSuccessor(), hasIssueBody(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement() (+64 more)

### Community 99 - "classify-marked-commits.ts"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 100 - "intent.ts"
Cohesion: 0.05
Nodes (58): enqueueMetadataRecovery(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+50 more)

### Community 101 - "projectPolicy"
Cohesion: 0.13
Nodes (27): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+19 more)

### Community 102 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 103 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (40): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+32 more)

### Community 104 - "model-routes.ts"
Cohesion: 0.15
Nodes (17): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, qaPolicyRoute(), resolveModelRoute(), validModelSetting(), claudeArguments() (+9 more)

### Community 105 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (29): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, positive(), STATE, UNFINISHED, commitStatusFailed(), completedCheckFailed() (+21 more)

### Community 106 - "qa/assignment.ts"
Cohesion: 0.20
Nodes (18): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+10 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), providers (+14 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.18
Nodes (23): connections(), fs, main(), path, atomicWrite(), crypto, ensureInside(), { execFileSync } (+15 more)

### Community 109 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 110 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (27): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+19 more)

### Community 111 - "follow-production.ts"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 112 - "ref_node_fs"
Cohesion: 0.04
Nodes (56): [cmd,...rawArgs], packedConsumerPnpmRepair(), sha256(), AppTrialCommandIO, FLAGS, incidentCommand(), IncidentCommandIO, option() (+48 more)

### Community 113 - "telemetry.ts"
Cohesion: 0.05
Nodes (72): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+64 more)

### Community 114 - "jira-time.ts"
Cohesion: 0.14
Nodes (33): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+25 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 118 - "automation-merge.ts"
Cohesion: 0.21
Nodes (17): MISSING_NATIVE_LINK, approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge() (+9 more)

### Community 119 - "Inspector.tsx"
Cohesion: 0.19
Nodes (20): createConversationDrafts(), DrawerHeading(), DrawerNavigation, DrawerPage(), breadcrumb(), DrawerEntry, drawerPageState(), DrawerPath (+12 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+11 more)

### Community 121 - "session-bridge.ts"
Cohesion: 0.10
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 122 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 123 - "transport.ts"
Cohesion: 0.13
Nodes (24): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+16 more)

### Community 124 - "shared.ts"
Cohesion: 0.05
Nodes (64): OwnerStepItem, ownerStepItems(), signIn(), assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport() (+56 more)

### Community 125 - "retire-bot-closed-pr.ts"
Cohesion: 0.21
Nodes (20): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES (+12 more)

### Community 126 - "sign-in-unpark.ts"
Cohesion: 0.09
Nodes (37): plainWords(), tidy(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+29 more)

### Community 127 - "enrollment-gate.ts"
Cohesion: 0.36
Nodes (15): currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+7 more)

### Community 128 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.08
Nodes (39): nextAttemptAt(), classifyStop(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, applies(), readOnlyStopNote(), readOnlyStopReadback() (+31 more)

### Community 130 - "history-budget.ts"
Cohesion: 0.12
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+8 more)

### Community 131 - "GitHubDelivery"
Cohesion: 0.07
Nodes (48): removeAdoptedClone(), namedRepairIds(), GitHubDelivery, retireRefusedQA(), savedQAResult(), originalReview(), diagnosisStop, readDiagnosis() (+40 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.18
Nodes (22): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), midnight(), TicketDay (+14 more)

### Community 133 - "QuestionStepper.tsx"
Cohesion: 0.09
Nodes (40): FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+32 more)

### Community 134 - "original-git.ts"
Cohesion: 0.18
Nodes (25): Classification, fetchMissingTips(), MarkerObservation, Git, hasCommit(), isSha(), Options, shallowBoundaries() (+17 more)

### Community 135 - "accessibility-sources.ts"
Cohesion: 0.17
Nodes (24): disqualifiedPlacements, initialBacklogStatus(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields (+16 more)

### Community 136 - "projects.ts"
Cohesion: 0.06
Nodes (60): project, [projectId, jobId, ...extra], assertFeaturePlanningConfig(), FeaturePlanningBindings, escaped(), IntakeBinding, intakeJql(), intakeLocation() (+52 more)

### Community 137 - "marker-adoption.ts"
Cohesion: 0.22
Nodes (16): readQuotaCandidate(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+8 more)

### Community 138 - "process.ts"
Cohesion: 0.09
Nodes (33): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At, Errno, errno() (+25 more)

### Community 139 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 140 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 141 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 143 - "notifications.ts"
Cohesion: 0.05
Nodes (46): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), ConversationResultSchema, followupReadOnly(), clamp() (+38 more)

### Community 144 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (34): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+26 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.13
Nodes (13): CaptureRecipient, archiveBinding, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, artifact, attemptResponse (+5 more)

### Community 147 - "scheduler.ts"
Cohesion: 0.09
Nodes (22): Clock, OfficeCapacity, checkpointLabel(), fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+14 more)

### Community 148 - "session-context-file.ts"
Cohesion: 0.18
Nodes (16): Bound, packContextFailure(), PackedContextFailure, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 149 - "repoRoot"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 150 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (20): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+12 more)

### Community 151 - "replay.ts"
Cohesion: 0.14
Nodes (19): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+11 more)

### Community 152 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 154 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 155 - "audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 157 - "DeploymentFence"
Cohesion: 0.19
Nodes (9): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+1 more)

### Community 158 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), verifyReword() (+1 more)

### Community 159 - "cms-source-coverage.ts"
Cohesion: 0.27
Nodes (11): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), CMS_COVERAGE_SOURCE, cmsSourceCoverageMode() (+3 more)

### Community 160 - "push-credentials.ts"
Cohesion: 0.21
Nodes (13): KeychainKeySource, Execute, assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file() (+5 more)

### Community 161 - "failed-native-files.ts"
Cohesion: 0.11
Nodes (18): author, card, checkout, comment, commit, failure, final, initial (+10 more)

### Community 162 - "security.ts"
Cohesion: 0.11
Nodes (23): BARE_CREDENTIAL, URL_USERINFO, AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE (+15 more)

### Community 163 - "plans.cjs"
Cohesion: 0.13
Nodes (27): fs, main(), parse(), path, repoRoot(), walk(), association(), auditedDigests() (+19 more)

### Community 164 - "recover-source-scan.ts"
Cohesion: 0.20
Nodes (14): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, openSourceIssues() (+6 more)

### Community 165 - "launch-profile.ts"
Cohesion: 0.23
Nodes (11): aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants(), Inode, reader, config(), ghLaunchProfile(), verify() (+3 more)

### Community 166 - "pr-conversation-comment.ts"
Cohesion: 0.21
Nodes (14): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkedBox(), readBackRedo(), Execute, postPrComment() (+6 more)

### Community 167 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 168 - "sha"
Cohesion: 0.28
Nodes (14): baseline, checkSourceComparison(), openSourceCapture(), verifyDocument(), canonical(), baselineOnly(), covered(), finding (+6 more)

### Community 169 - "advance-recovery.ts"
Cohesion: 0.22
Nodes (14): actions, advanceRecovery(), Commit, RecoveryActions, RecoveryCase, due(), finishCases(), FollowUp (+6 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget(), LaunchContext (+8 more)

### Community 171 - "worker-runtime.ts"
Cohesion: 0.09
Nodes (28): candidateWorkspaceEnvironment(), assignmentSubject(), prepareExposure(), taskBriefing(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief (+20 more)

### Community 172 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 173 - "original-cache.ts"
Cohesion: 0.13
Nodes (17): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit (+9 more)

### Community 174 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 175 - "time-ledger.ts"
Cohesion: 0.27
Nodes (12): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, clearUnsent(), dueUnsent(), markUnsent() (+4 more)

### Community 176 - "EffectIntent"
Cohesion: 0.12
Nodes (23): originalBoardWrite(), settleOriginalBoard(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), originalClaimIds() (+15 more)

### Community 177 - "pre-push-boundary.ts"
Cohesion: 0.22
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 178 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 179 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 180 - "project-settings-summary.ts"
Cohesion: 0.31
Nodes (8): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, projectSettingsSummary(), resolveProjectPolicy(), OfficeConfigProjectSettings

### Community 181 - "vendor-readback-action.ts"
Cohesion: 0.07
Nodes (54): currentOutbox(), vendorRetrospective(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope (+46 more)

### Community 182 - "GitHubOperations"
Cohesion: 0.31
Nodes (5): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 183 - "proof-comment.ts"
Cohesion: 0.47
Nodes (11): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+3 more)

### Community 184 - "OfficeSnapshot"
Cohesion: 0.08
Nodes (39): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, DAYS (+31 more)

### Community 185 - "closeout-supervision-proof.ts"
Cohesion: 0.23
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+3 more)

### Community 186 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 187 - "repair-routes.ts"
Cohesion: 0.21
Nodes (10): ModelRoute, effort, pin, policy, provider, Selection, task, codexArguments() (+2 more)

### Community 188 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 189 - "statusField"
Cohesion: 0.09
Nodes (54): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), hasLaneEffect(), readBackLegacyLane(), Route (+46 more)

### Community 190 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 191 - "repair-session-receipt.ts"
Cohesion: 0.36
Nodes (8): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), boundCodexResult(), SLACK_DESKTOP_FEATURES, slackDesktopArguments()

### Community 192 - "ref_zod"
Cohesion: 0.08
Nodes (47): activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), FollowPolicy, readActiveRelease(), checkRepairTarget() (+39 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 194 - "connectWith"
Cohesion: 0.38
Nodes (5): health(), connectWith(), data(), envelope(), JiraWorklogs

### Community 195 - "candidate-build.ts"
Cohesion: 0.11
Nodes (30): assertionTitle(), requireShape(), buildCandidate(), CandidateInput, assertionReport(), regression(), verifyCandidate(), checkedFiles() (+22 more)

### Community 196 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 197 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 198 - "sealed-source-capture.ts"
Cohesion: 0.31
Nodes (8): captureRecipient(), maximumSealedCapture, openCaptureEnvelope(), payload, readPrivateKey(), recipientFingerprint(), sealed, origin

### Community 199 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 200 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 202 - "routing.js"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "cost-totals.ts"
Cohesion: 0.47
Nodes (5): awaitingEvidence(), CaptureContext, inCostWindow(), TicketCost, ticketCosts()

### Community 204 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 205 - "qa-plan-retry.ts"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 206 - "slack-supersession.ts"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 208 - "acl_record"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 210 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 213 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 214 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `workKey`, `deliveryInputSha256`, `checkpoint-completion.ts`, `TicketJob`, `draft-provenance.ts`, `recover-it-handoff.ts`, `coordination-pump.ts`, `vendor-issue.ts`, `features.ts`, `repair-activation.ts`, `marker-correction.ts`, `handsOff`, `deploy.ts`, `project-graphql.ts`, `routing.ts`, `decide-review.ts`, `request.ts`, `run-retrospective.ts`, `publish-pr.ts`, `harnessDelivers`, `record-trigger.ts`, `metadata-recheck-cards.ts`, `daily-cto.ts`, `.activeClaims`, `follow-operations.ts`, `api-routes.ts`, `display-check.ts`, `ticket-stage-runner.ts`, `ref_node_sqlite`, `requireProof`, `stopped-record.ts`, `delivery-retry.ts`, `follow-checkpoint.ts`, `judge-resumes.ts`, `.transaction`, `assignment-poll.ts`, `.getEffect`, `Engine`, `write-boundary.ts`, `investigations/ledger.ts`, `agents.ts`, `setup-stop-cap.ts`, `tracking-issue.ts`, `maintenance/maintenance.ts`, `pr-observation-graphql.ts`, `brain/reader.ts`, `jiraBinding`, `cms-handoff/capture.ts`, `.emit`, `outbox.ts`, `scheduled-captures.ts`, `resume-arrivals.ts`, `scheduled-captures.ts`, `ref_node_crypto`, `failed-native-archive.ts`, `command`, `scheduled-work.ts`, `state-parts.ts`, `Ticket`, `trial-comment.ts`, `stage-prompts.ts`, `marker-correction-task.ts`, `http/commands.ts`, `blocker-followups.ts`, `OfficeProject`, `repair-freeze.ts`, `Role`, `automated-publication.ts`, `trial-proof.ts`, `observed.ts`, `engine.ts`, `covered-alert/observe.ts`, `source-review-evidence.ts`, `store/effects.ts`, `offices.ts`, `retire-backlogged.ts`, `jira-attempts.ts`, `jira-azure/issue-publication.ts`, `file-lesson-issue.ts`, `classify-marked-commits.ts`, `intent.ts`, `projectPolicy`, `readiness/failed-check-diagnosis.ts`, `cost-ledger.ts`, `follow-production.ts`, `ref_node_fs`, `telemetry.ts`, `jira-time.ts`, `observe-github-merges.ts`, `automation-merge.ts`, `session-bridge.ts`, `transport.ts`, `shared.ts`, `retire-bot-closed-pr.ts`, `sign-in-unpark.ts`, `enrollment-gate.ts`, `poll-timings.ts`, `history-budget.ts`, `GitHubDelivery`, `harness-baseline.ts`, `original-git.ts`, `accessibility-sources.ts`, `marker-adoption.ts`, `poll-timings.ts`, `notifications.ts`, `scheduler.ts`, `goal-reviews.ts`, `push-credentials.ts`, `recover-source-scan.ts`, `pr-conversation-comment.ts`, `sha`, `advance-recovery.ts`, `reconcile-merges.cjs`, `worker-runtime.ts`, `time-ledger.ts`, `EffectIntent`, `vendor-readback-action.ts`, `GitHubOperations`, `proof-comment.ts`, `OfficeSnapshot`, `closeout-supervision-proof.ts`, `statusField`, `source-comparison-packet.ts`, `ProjectProgress`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Should `workKey` be split into smaller, more focused modules?**
  _Cohesion score 0.02970200531176141 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `Store` to `workKey`, `deliveryInputSha256`, `checkpoint-completion.ts`, `GitHubDelivery`, `TicketJob`, `draft-provenance.ts`, `original-git.ts`, `OfficeSnapshot`, `officeTime`, `marker-adoption.ts`, `coordination-pump.ts`, `marker-correction.ts`, `handsOff`, `notifications.ts`, `project-graphql.ts`, `routing.ts`, `decide-review.ts`, `call-scope.ts`, `request.ts`, `run-retrospective.ts`, `scheduler.ts`, `App.tsx`, `publish-pr.ts`, `harnessDelivers`, `record-trigger.ts`, `metadata-recheck-cards.ts`, `.activeClaims`, `ticket-stage-runner.ts`, `recovery-read-scope.ts`, `stopped-record.ts`, `delivery-retry.ts`, `assignment-poll.ts`, `.getEffect`, `EffectIntent`, `tracking-issue.ts`, `proof-comment.ts`, `OfficeSnapshot`, `closeout-supervision-proof.ts`, `.emit`, `statusField`, `outbox.ts`, `resume-arrivals.ts`, `scheduled-captures.ts`, `scheduled-work.ts`, `stage-prompts.ts`, `ProjectProgress`, `marker-correction-task.ts`, `repair-freeze.ts`, `Role`, `covered-alert/observe.ts`, `retire-backlogged.ts`, `readiness/failed-check-diagnosis.ts`, `observe-github-merges.ts`, `automation-merge.ts`, `transport.ts`, `shared.ts`, `retire-bot-closed-pr.ts`, `sign-in-unpark.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `deliveryInputSha256` be split into smaller, more focused modules?**
  _Cohesion score 0.05302464525765497 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `workKey`, `deliveryInputSha256`, `checkpoint-completion.ts`, `coordination-pump.ts`, `vendor-issue.ts`, `features.ts`, `repair-activation.ts`, `deploy.ts`, `project-graphql.ts`, `routing.ts`, `decide-review.ts`, `call-scope.ts`, `publish-pr.ts`, `follow-operations.ts`, `api-routes.ts`, `display-check.ts`, `ticket-stage-runner.ts`, `index.ts`, `requireProof`, `delivery-retry.ts`, `follow-checkpoint.ts`, `assignment-poll.ts`, `.getEffect`, `Engine`, `agents.ts`, `Store`, `maintenance/maintenance.ts`, `brain/reader.ts`, `jiraBinding`, `cms-handoff/capture.ts`, `resume-arrivals.ts`, `scheduled-captures.ts`, `ref_node_crypto`, `failed-native-archive.ts`, `scheduled-work.ts`, `Ticket`, `stage-prompts.ts`, `http/commands.ts`, `OfficeProject`, `repair-freeze.ts`, `automated-publication.ts`, `trial-proof.ts`, `observed.ts`, `follow-worker.ts`, `engine.ts`, `covered-alert/observe.ts`, `source-review-evidence.ts`, `store/effects.ts`, `offices.ts`, `retire-backlogged.ts`, `repair-selection.ts`, `jira-azure/issue-publication.ts`, `file-lesson-issue.ts`, `intent.ts`, `projectPolicy`, `deploy-plan.ts`, `backup-stores.ts`, `cost-ledger.ts`, `ref_node_fs`, `jira-time.ts`, `session-bridge.ts`, `GitHubDelivery`, `original-git.ts`, `accessibility-sources.ts`, `process.ts`, `poll-timings.ts`, `notifications.ts`, `session-scope.ts`, `recover-source-scan.ts`, `pr-conversation-comment.ts`, `wiki-check.ts`, `sha`, `worker-runtime.ts`, `time-ledger.ts`, `vendor-readback-action.ts`, `GitHubOperations`, `repair-tip.ts`, `statusField`, `repair-session-receipt.ts`, `ref_zod`, `connectWith`, `candidate-build.ts`, `command-registry.ts`, `ProjectProgress`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `checkpoint-completion.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1103448275862069 - nodes in this community are weakly interconnected._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.05488505747126437 - nodes in this community are weakly interconnected._