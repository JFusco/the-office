# Graph Report - the-office  (2026-12-31)

## Corpus Check
- 2093 files · ~979,412 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11698 nodes · 56536 edges · 232 communities (223 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1605 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cd05540a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- read-only-stop.ts
- assertMetadataBinding
- MapView.tsx
- officeTime
- digest
- assign-unowned-issue.ts
- rootArtifact
- run-retrospective.ts
- resume-arrivals.ts
- github-readiness.ts
- hasUncertainEffects
- recovery-read-scope.ts
- call-scope.ts
- index.ts
- park-writes.ts
- coordination.ts
- promotion-pr.ts
- Conversation.tsx
- github.ts
- security.ts
- App.tsx
- ownedPath
- incidents/routes.ts
- index.tsx
- .getEffect
- deploy.ts
- worker-result.ts
- command
- .save
- review-dependencies.ts
- knowledge.ts
- EffectIntent
- Role
- resume-arrivals.ts
- assignment-poll.ts
- harnessDelivers
- workflow-log/assignment.ts
- ref_node_sqlite
- lesson-selection.ts
- dependency-bots/adopt.ts
- admit-improvement.ts
- Store
- retrospective-subject.ts
- assignment-prompt.ts
- incidents.ts
- scheduled-captures.ts
- Offices
- pilot-delivery.ts
- cx
- checkedProjectKey
- outbox.ts
- weekly-rollup.ts
- credential-spans.ts
- stopped-record.ts
- stage-result-schema.ts
- notifications.ts
- GitHubDelivery
- cmsSourceCoverageProject
- refresh-issue-state.cjs
- cms-handoff/capture.ts
- agents.ts
- rejected-draft-push.ts
- bot-redo/reconcile.ts
- scoped-reads.ts
- ticket-stage-runner.ts
- jira-time.ts
- recover-metadata-park.ts
- covered-alert/observe.ts
- time-scope.ts
- coordination-pump.ts
- scheduler.ts
- delivery-retry.ts
- authorization.ts
- observe-reservations.ts
- rate-limit-samples.ts
- brain/reader.ts
- blocker-followups.ts
- metadata-admission.ts
- scheduled-work.ts
- push-credentials.ts
- intent.ts
- metadata-context.ts
- ref_node_path
- publish-pr.ts
- Ticket
- tracking-issue.ts
- features/workflow.ts
- engine.ts
- owned-artifact.ts
- prompts/conversations.ts
- identity-runtime.ts
- activeEffectId
- jira-stage.ts
- history-budget.ts
- SourceScanArchive
- ticket-evidence.ts
- features/commands.ts
- projects.ts
- service-health.ts
- project-policy.ts
- jira-to-do.ts
- coordination-tick.ts
- artifacts.ts
- state-parts.ts
- backlog-promotion.ts
- engine-range.ts
- write-boundary.ts
- ref_zod
- .emit
- accessibility-sources.ts
- snapshot-stores.ts
- OfficeProject
- marker/recheck.ts
- recorded-gh-command.ts
- deploy-command.ts
- source-review-evidence.ts
- process.ts
- telemetry.ts
- on-merge-sync.cjs
- trial-packet.ts
- merge-wiki-sync.cjs
- restoreInPlace
- detail-html.cjs
- daily-cto.ts
- transport.ts
- observe-github-merges.ts
- sign-in-unpark.ts
- conversations/conversations.ts
- delivery-evidence.ts
- audit-plan-candidates.cjs
- store/effects.ts
- stale-own-description.ts
- HistoryRefusal
- pnpm-age-violation.ts
- pr-metadata.ts
- TelemetryPanel.tsx
- dependencies.ts
- session-context-client.ts
- shared.ts
- compare-handoffs.ts
- work.ts
- session-bridge.ts
- maintenance/maintenance.ts
- hours-history.ts
- cost-ledger.ts
- archive-plan.cjs
- judge-resumes.ts
- proof-comment.ts
- features.ts
- session-context-file.ts
- replay.ts
- github-proof.ts
- MaintenanceRun
- harness-baseline.ts
- RecoveryReadEvidence
- CommandRegistry
- poll-timings.ts
- pr-observation-graphql.ts
- routing.cjs
- goal-reporting.ts
- wiki-graph.cjs
- plans.cjs
- spawn-command.ts
- reuse-quality.mjs
- session-context-file.ts
- app-config.ts
- cms-handoff/ledger.ts
- unit-test-scope.mjs
- controller-runtime.ts
- cms-source-coverage.ts
- maintenance/source-comparison.ts
- session-scope.ts
- metadata-review.ts
- remove-candidate.ts
- source-review-boundary.ts
- route-activation.ts
- it-request.ts
- native-claim-refusals.ts
- trial-pr-edit.ts
- landed-fix.ts
- ref_node_child_process
- TicketJob
- draft-provenance.ts
- checkout-status.ts
- scan.ts
- common.cjs
- sanitize
- observed.ts
- reconcile-merges.cjs
- workflow-audit/audit.ts
- GitHubOperations
- call-ledger.ts
- claude-session-context.ts
- OfficeConfigView.tsx
- restart-stopped-writers.ts
- session-coverage.ts
- contracts/failed-check-diagnosis.ts
- pr-body.ts
- readBoundedBytesNoFollowSync
- DeploymentFence
- incident-command.ts
- ref_node_crypto
- delivery-scratch.ts
- readiness/failed-check-diagnosis.ts
- project-policy-config.ts
- retired-links.cjs
- merge-reads.cjs
- local-history.ts
- resume-control.ts
- metadata-park-words.ts
- verified-ci-retry.ts
- source-observation.ts
- wait-idle.ts
- validate_pr_body.cjs
- extract-worker.mjs
- office-qa-handoff.ts
- evidence-text.ts
- extract-worker.mjs
- SessionBridge
- live-reach.ts
- schema-refusal.ts
- ref_yaml
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts
- .transaction
- validate_wiki_pr_body.cjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 828 edges
2. `TicketJob` - 509 edges
3. `digest()` - 477 edges
4. `GitHubDelivery` - 274 edges
5. `command()` - 222 edges
6. `holdReason()` - 214 edges
7. `currentAssignment()` - 214 edges
8. `workKey()` - 176 edges
9. `OfficeSnapshot` - 168 edges
10. `StageResult` - 166 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts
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
- 2-file cycle: `server/delivery/readiness/automation-merge.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts`
- 2-file cycle: `server/delivery/recovery/marker/recheck.ts -> server/scheduling/requests.ts -> server/delivery/recovery/marker/recheck.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/readiness/major-upgrades/evidence.ts -> server/delivery/readiness/major-upgrades/supplemental-evidence.ts -> server/delivery/readiness/major-upgrades/review-correction.ts -> server/delivery/readiness/major-upgrades/evidence.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (232 total, 9 thin omitted)

### Community 0 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (34): nextAttemptAt(), classifyStop(), consecutiveReadOnlyStops(), readOnlyFailure(), readOnlyStop(), readOnlyStopReason(), recordedReadOnlyStop(), Run (+26 more)

### Community 1 - "assertMetadataBinding"
Cohesion: 0.17
Nodes (33): queueCorrectedMetadata(), readCorrection(), selection, sha, unpublished(), verifyCorrection(), correctionPush(), assessPRMetadata() (+25 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.05
Nodes (69): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget() (+61 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (125): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+117 more)

### Community 4 - "digest"
Cohesion: 0.04
Nodes (137): reviewedImplementer(), ReleasedBy, verifyMergeActions(), verifyQuotaWriterReview(), sha256Schema, createdContentSha256(), quotaProposal(), Entry (+129 more)

### Community 5 - "assign-unowned-issue.ts"
Cohesion: 0.09
Nodes (33): defaultPickupStatus(), ensurePickupCard(), boundDashboard(), dashboardBindings, DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue (+25 more)

### Community 6 - "rootArtifact"
Cohesion: 0.05
Nodes (73): assertCoreCloseoutCoverage(), Assessment, CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint(), closeoutRecoveryCandidate(), CloseoutRecoveryKind (+65 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (107): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), suggestionInstruction(), captureLearning() (+99 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.04
Nodes (121): matchingAdoptionDelivery(), failedLookup(), stopInstruction(), Stopped, stoppedDeliveryTitle(), writerOutbox(), pairedQASummary(), coveredAdoption() (+113 more)

### Community 9 - "github-readiness.ts"
Cohesion: 0.04
Nodes (156): unsettledFor(), publishedConflict(), verifySuccessorRun(), verifySuccessorTag(), verifyNpmPublication(), admitPublisherRecovery(), recoverSuccessorPublication(), verifiedSuccessorForCloseout() (+148 more)

### Community 10 - "hasUncertainEffects"
Cohesion: 0.06
Nodes (90): assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), recoverCompletedQuota(), scratchInstructions(), resumeLinkedDelivery(), assertRecoveredImplementationApproach(), reviewInstructions() (+82 more)

### Community 11 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (46): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+38 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.08
Nodes (43): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+35 more)

### Community 13 - "index.ts"
Cohesion: 0.05
Nodes (62): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+54 more)

### Community 14 - "park-writes.ts"
Cohesion: 0.08
Nodes (79): laneName(), movableLane(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), decisionMarker() (+71 more)

### Community 15 - "coordination.ts"
Cohesion: 0.04
Nodes (40): savePickup(), maintenancePolicies(), HISTORICAL_ASSIGNEE, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+32 more)

### Community 16 - "promotion-pr.ts"
Cohesion: 0.09
Nodes (45): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+37 more)

### Community 17 - "Conversation.tsx"
Cohesion: 0.09
Nodes (32): ChatMarkdown(), Conversation(), send(), ConversationDraft, handoffStatusLabel, itRequest(), ChatMarkdown, MessageText() (+24 more)

### Community 18 - "github.ts"
Cohesion: 0.06
Nodes (42): timeout, withGitHubOperation(), checkProvenance(), carry(), GitHubMonitor, responseBody(), Field, issueBoardValue() (+34 more)

### Community 19 - "security.ts"
Cohesion: 0.04
Nodes (88): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+80 more)

### Community 20 - "App.tsx"
Cohesion: 0.04
Nodes (82): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf() (+74 more)

### Community 21 - "ownedPath"
Cohesion: 0.05
Nodes (107): assessOriginal(), privatePath(), HarnessControl, actionInputs(), ActionInputs, extract(), changedAction(), pins() (+99 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (70): ActionFact, actionFacts(), ActionStores, currentContract(), Finding, finding(), readback, Source (+62 more)

### Community 23 - "index.tsx"
Cohesion: 0.05
Nodes (116): TeamView, lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+108 more)

### Community 24 - ".getEffect"
Cohesion: 0.10
Nodes (53): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+45 more)

### Community 25 - "deploy.ts"
Cohesion: 0.07
Nodes (70): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), ActiveRelease, BUILD_ENV (+62 more)

### Community 26 - "worker-result.ts"
Cohesion: 0.09
Nodes (35): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), AssignmentLookups (+27 more)

### Community 27 - "command"
Cohesion: 0.04
Nodes (90): sourceVersions(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+82 more)

### Community 28 - ".save"
Cohesion: 0.07
Nodes (64): assignmentKnowledge(), authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile() (+56 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.06
Nodes (63): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists() (+55 more)

### Community 30 - "knowledge.ts"
Cohesion: 0.08
Nodes (37): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+29 more)

### Community 31 - "EffectIntent"
Cohesion: 0.05
Nodes (48): Write, GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher (+40 more)

### Community 32 - "Role"
Cohesion: 0.12
Nodes (32): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, SendMessage (+24 more)

### Community 33 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (74): canonical(), displayBinding(), displayBySubject(), eventId(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility() (+66 more)

### Community 34 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (54): maintenanceCandidate(), cleanupDue(), retryCandidateCleanup(), promotionEffects(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED (+46 more)

### Community 35 - "harnessDelivers"
Cohesion: 0.04
Nodes (138): readBoundRecovery(), readBoundResult(), inspect(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaObserver(), quotaOriginal() (+130 more)

### Community 36 - "workflow-log/assignment.ts"
Cohesion: 0.22
Nodes (16): officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry(), transientScannerJobs() (+8 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (66): artifactStatus(), inspectTechnicalReviews(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+58 more)

### Community 38 - "lesson-selection.ts"
Cohesion: 0.09
Nodes (52): guidanceExcerpt(), officeKnowledgeSnapshot(), prepareExposure(), lessonForProject(), INSTALLED, installedLesson(), lessonRank(), priority() (+44 more)

### Community 39 - "dependency-bots/adopt.ts"
Cohesion: 0.07
Nodes (66): alertScanHealth(), Attempt, beginAlertScan(), History, observations, Phase, ALERT_SCAN_INTERVAL_MS, alertScanDue() (+58 more)

### Community 40 - "admit-improvement.ts"
Cohesion: 0.17
Nodes (24): checkEmployeeTarget(), initiativePolicy, permitted(), assertCandidateScope(), assertEmployeeBase(), checkEmployeeDraft(), deliveryBlock(), mergedCloseout() (+16 more)

### Community 41 - "Store"
Cohesion: 0.03
Nodes (102): ConversationRetry, requireEmptyWriterSession(), accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), CorrectionStep (+94 more)

### Community 42 - "retrospective-subject.ts"
Cohesion: 0.09
Nodes (41): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), withDemand(), appendLearningFacts() (+33 more)

### Community 43 - "assignment-prompt.ts"
Cohesion: 0.11
Nodes (23): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+15 more)

### Community 44 - "incidents.ts"
Cohesion: 0.08
Nodes (55): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), digest(), incidentId() (+47 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.16
Nodes (42): automaticPickupStatus(), createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+34 more)

### Community 46 - "Offices"
Cohesion: 0.18
Nodes (6): resumablePilots(), hasUnsavedOfficeMirror(), recoveryReadProject(), deliveryTeamQueue(), Offices, markCaptureStart()

### Community 47 - "pilot-delivery.ts"
Cohesion: 0.14
Nodes (38): approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled() (+30 more)

### Community 48 - "cx"
Cohesion: 0.07
Nodes (65): labels, displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+57 more)

### Community 49 - "checkedProjectKey"
Cohesion: 0.06
Nodes (76): writerRefused(), writerSuccessor(), proposalIssue(), assessLessonGap(), assessment, sentence, attemptedFiling(), checkExistingWork() (+68 more)

### Community 50 - "outbox.ts"
Cohesion: 0.04
Nodes (112): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), metadataParkAction(), ADOPTION_STALLED_MS, backlogPromotionActionFields(), deliveryStopKind(), firstGitHubMailbox() (+104 more)

### Community 51 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (35): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating() (+27 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (59): WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, fingerprint(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+51 more)

### Community 54 - "stage-result-schema.ts"
Cohesion: 0.06
Nodes (49): ApproachSchema, declaredReviewInputSchema, heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope() (+41 more)

### Community 55 - "notifications.ts"
Cohesion: 0.05
Nodes (48): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+40 more)

### Community 56 - "GitHubDelivery"
Cohesion: 0.03
Nodes (164): CheckoutMismatch, installDependencies(), removeAdoptedClone(), returnSelection(), observePrerequisites(), GitHubDelivery, assertUnpublishedEffects(), closeoutClaim() (+156 more)

### Community 57 - "cmsSourceCoverageProject"
Cohesion: 0.29
Nodes (8): leftToNextRun(), NEXT_RUN_DUE_MS, night(), STOPPED, checkpointSuperseded(), REOBSERVED, resolvedHandoffWait(), cmsSourceCoverageProject()

### Community 58 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (37): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+29 more)

### Community 60 - "agents.ts"
Cohesion: 0.09
Nodes (32): itChatPrompt(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT (+24 more)

### Community 61 - "rejected-draft-push.ts"
Cohesion: 0.14
Nodes (18): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+10 more)

### Community 62 - "bot-redo/reconcile.ts"
Cohesion: 0.09
Nodes (55): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), REBASE, rebaseArgs(), rebaseComment(), belongsTo() (+47 more)

### Community 63 - "scoped-reads.ts"
Cohesion: 0.29
Nodes (9): SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts, scopedReads() (+1 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (53): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+45 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.07
Nodes (54): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+46 more)

### Community 66 - "recover-metadata-park.ts"
Cohesion: 0.24
Nodes (15): metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt(), assertMetadataRecheckCardsCurrent() (+7 more)

### Community 67 - "covered-alert/observe.ts"
Cohesion: 0.17
Nodes (27): [id, job, ...extra], project, coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeCoveredAlert(), observeOriginal(), assertOriginalClaims() (+19 more)

### Community 68 - "time-scope.ts"
Cohesion: 0.16
Nodes (26): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+18 more)

### Community 69 - "coordination-pump.ts"
Cohesion: 0.16
Nodes (29): ATTEMPT_DELAYS_MS, admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+21 more)

### Community 70 - "scheduler.ts"
Cohesion: 0.13
Nodes (16): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+8 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.05
Nodes (90): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+82 more)

### Community 72 - "authorization.ts"
Cohesion: 0.08
Nodes (76): employeeTargetChanged, hasSource(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief(), gitRead(), verifiedReferences() (+68 more)

### Community 73 - "observe-reservations.ts"
Cohesion: 0.06
Nodes (93): currentOutbox(), material(), reservationOutbox(), deliveryRetryDecisions(), inheritedOverrides, inspectionEnv, inspectionOverrides(), failedTargetRun() (+85 more)

### Community 74 - "rate-limit-samples.ts"
Cohesion: 0.10
Nodes (20): CallLedger, bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, WriteCredential, SelectedWriter, credentialOptions() (+12 more)

### Community 75 - "brain/reader.ts"
Cohesion: 0.08
Nodes (28): knowledgeActivity(), knowledgeActivityPage(), AssignmentHints, assignmentQuery(), common, problems, products, relevantNote() (+20 more)

### Community 76 - "blocker-followups.ts"
Cohesion: 0.06
Nodes (76): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), NO_RECORD (+68 more)

### Community 77 - "metadata-admission.ts"
Cohesion: 0.15
Nodes (30): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), attestedDescriptionProof(), CLOSING_LINK_QUERY, Binding, historyBeforeWrite() (+22 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (47): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), vendorReadbackConversationHistory(), deliverySlot(), Ownership, ownershipContext (+39 more)

### Community 79 - "push-credentials.ts"
Cohesion: 0.32
Nodes (10): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+2 more)

### Community 80 - "intent.ts"
Cohesion: 0.08
Nodes (42): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+34 more)

### Community 81 - "metadata-context.ts"
Cohesion: 0.16
Nodes (21): attestedPredecessor(), correctionHeads(), published(), validCorrectionHistory(), metadataAdmissionRefusal(), settledEarlierMetadataRepair(), dispatchedMetadataEffect(), savedMetadataReview() (+13 more)

### Community 82 - "ref_node_path"
Cohesion: 0.05
Nodes (37): file, folder, logs, root, qualify(), Execute, major(), Fetch (+29 more)

### Community 83 - "publish-pr.ts"
Cohesion: 0.07
Nodes (51): assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold, CheckoutSource, recordCheckoutHold(), checkCompetingCheckout(), CheckoutCandidate (+43 more)

### Community 84 - "Ticket"
Cohesion: 0.08
Nodes (40): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+32 more)

### Community 85 - "tracking-issue.ts"
Cohesion: 0.09
Nodes (47): coveredIssueReadback(), closure(), comment(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker() (+39 more)

### Community 86 - "features/workflow.ts"
Cohesion: 0.06
Nodes (59): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+51 more)

### Community 87 - "engine.ts"
Cohesion: 0.05
Nodes (35): noQuotaHold, ResumeProject, az(), AzureMonitor, correlatedBuild(), enableNightly(), drainMaintenance(), reconcileMaintenance() (+27 more)

### Community 88 - "owned-artifact.ts"
Cohesion: 0.05
Nodes (72): isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), outputs, acceptedCheckpointResult(), openCaptureEnvelope() (+64 more)

### Community 89 - "prompts/conversations.ts"
Cohesion: 0.06
Nodes (56): ctoChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, intakeMembership(), jiraReadbackPrompt(), jiraReconcilePrompt() (+48 more)

### Community 90 - "identity-runtime.ts"
Cohesion: 0.07
Nodes (31): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+23 more)

### Community 91 - "activeEffectId"
Cohesion: 0.03
Nodes (224): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite() (+216 more)

### Community 92 - "jira-stage.ts"
Cohesion: 0.09
Nodes (31): runsInPrimaryCheckout(), stagePrompt(), StagePromptInput, METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote() (+23 more)

### Community 93 - "history-budget.ts"
Cohesion: 0.24
Nodes (5): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB

### Community 94 - "SourceScanArchive"
Cohesion: 0.20
Nodes (5): CaptureRecipient, ArchiveBinding, ScanOrigin, ExpiredSourceArchive, SourceScanArchive

### Community 95 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (30): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+22 more)

### Community 96 - "features/commands.ts"
Cohesion: 0.13
Nodes (48): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), planningContext(), confirmBrief(), FeaturePlanningBindings (+40 more)

### Community 97 - "projects.ts"
Cohesion: 0.06
Nodes (61): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, azureSchema, deploymentSchema, jiraSchema (+53 more)

### Community 98 - "service-health.ts"
Cohesion: 0.06
Nodes (45): replacedReadback(), providerFailure(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, recoveryHeld(), recoveryWait() (+37 more)

### Community 99 - "project-policy.ts"
Cohesion: 0.15
Nodes (15): ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait(), Read (+7 more)

### Community 100 - "jira-to-do.ts"
Cohesion: 0.13
Nodes (27): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), escaped(), IntakeBinding (+19 more)

### Community 101 - "coordination-tick.ts"
Cohesion: 0.15
Nodes (19): reconcileNoticeConfirmations(), interruptAdoptions(), dependencyCompletionKey(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched() (+11 more)

### Community 102 - "artifacts.ts"
Cohesion: 0.14
Nodes (29): pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, storeReviewBytes(), verifyReviewBytes(), DeclaredReviewInput, ReviewInput, writerHandoffSchema (+21 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 104 - "backlog-promotion.ts"
Cohesion: 0.06
Nodes (90): refreshBacklogPromotionOutbox(), currentCheckoutOwner(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+82 more)

### Community 105 - "engine-range.ts"
Cohesion: 0.83
Nodes (3): compare(), parts(), satisfiesRange()

### Community 106 - "write-boundary.ts"
Cohesion: 0.09
Nodes (28): GitHubAppConfig, operatorRollbackCredential(), GitHubIdentityRuntime, TRIAL_ONLY, ENDED, appToken(), claimRefusal(), Identified (+20 more)

### Community 107 - "ref_zod"
Cohesion: 0.04
Nodes (73): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+65 more)

### Community 108 - ".emit"
Cohesion: 0.06
Nodes (49): configureChannelNotices(), configureNotices(), recoverCTOInput(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMarkerReview(), enqueueMetadataRecovery(), laneRefusal (+41 more)

### Community 109 - "accessibility-sources.ts"
Cohesion: 0.16
Nodes (26): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields (+18 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 111 - "OfficeProject"
Cohesion: 0.08
Nodes (42): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+34 more)

### Community 112 - "marker/recheck.ts"
Cohesion: 0.03
Nodes (163): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, quotaRestartDecision(), Classification, ClassifyInput (+155 more)

### Community 113 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.07
Nodes (65): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+57 more)

### Community 115 - "source-review-evidence.ts"
Cohesion: 0.17
Nodes (26): readRetainedSource(), matchesScannerObservation(), captureRecipient(), compareSource(), readCapturedVersion(), rejection(), canonical(), missingSourceKey() (+18 more)

### Community 116 - "process.ts"
Cohesion: 0.04
Nodes (79): pendingQuotaWriter(), candidateWorkspaceEnvironment(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, readOriginalWriter() (+71 more)

### Community 117 - "telemetry.ts"
Cohesion: 0.07
Nodes (40): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+32 more)

### Community 118 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 119 - "trial-packet.ts"
Cohesion: 0.10
Nodes (28): ProofComment, QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision, approvedEntry() (+20 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 122 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 123 - "daily-cto.ts"
Cohesion: 0.06
Nodes (36): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage() (+28 more)

### Community 124 - "transport.ts"
Cohesion: 0.08
Nodes (41): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, WorkflowAuditTransport, captureWorkflowLog() (+33 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (21): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+13 more)

### Community 127 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (53): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+45 more)

### Community 128 - "delivery-evidence.ts"
Cohesion: 0.18
Nodes (22): diagnosisReaderStage, followupAction(), activationContext(), bindDeliveryRequest(), currentQASelection(), deliveryEvidence(), directStage(), exactRequestVisit() (+14 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "store/effects.ts"
Cohesion: 0.19
Nodes (18): CommentReceipt, botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), AppTrialResult, nextStep() (+10 more)

### Community 131 - "stale-own-description.ts"
Cohesion: 0.23
Nodes (15): reviewedDescription(), acceptedConflictUpdate(), readAttestedLeadResult(), attestedMetadataAdvisories(), isAttestedMetadataFinding(), openAdvisory(), retainsMetadataAdvisories(), conflictMetadataAdvisories() (+7 more)

### Community 132 - "HistoryRefusal"
Cohesion: 0.24
Nodes (17): HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget(), historyOid(), historyProject(), pinHistory(), readFixedAlert() (+9 more)

### Community 133 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 134 - "pr-metadata.ts"
Cohesion: 0.16
Nodes (13): errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), PatchReadSink, ReadSource, refField(), AttestedMetadataSelection (+5 more)

### Community 135 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (44): args, build, buildDisplay, confirmed, TelemetryReport, AzureBuild, BreakdownTable(), CostBar() (+36 more)

### Community 136 - "dependencies.ts"
Cohesion: 0.07
Nodes (60): initialManualStart(), recordCandidateCleanup(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), AlertContext, pendingCoveredBinding() (+52 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 138 - "shared.ts"
Cohesion: 0.04
Nodes (68): ctoInputIdentityMatches(), ctoInputRecovered(), assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports() (+60 more)

### Community 139 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 140 - "work.ts"
Cohesion: 0.07
Nodes (41): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+33 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 142 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (41): sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), captureFollowUpFailure(), missingFollowUpReport(), followUpCommandFormat(), binding() (+33 more)

### Community 143 - "hours-history.ts"
Cohesion: 0.09
Nodes (36): Attempt, ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection() (+28 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.08
Nodes (51): NOT_LANDED_SETTLE_MS, settleNotLanded(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress() (+43 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (52): absent(), IncidentLedger, isOpen(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress() (+44 more)

### Community 147 - "proof-comment.ts"
Cohesion: 0.30
Nodes (15): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+7 more)

### Community 148 - "features.ts"
Cohesion: 0.09
Nodes (38): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+30 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "replay.ts"
Cohesion: 0.14
Nodes (20): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+12 more)

### Community 151 - "github-proof.ts"
Cohesion: 0.20
Nodes (10): file, run, runs, safeComparison(), sha, time, positive, PublisherRecovery (+2 more)

### Community 152 - "MaintenanceRun"
Cohesion: 0.05
Nodes (80): ProducedIssue, originalFollowUp(), check(), requireEvidence(), stoppedFollowUpWithoutReport(), cardSchema, commentSchema, followUpReceipt() (+72 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 156 - "poll-timings.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.10
Nodes (44): ChildRequest, headCheckRuns(), failPRInventory(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages, embeddedHead() (+36 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "goal-reporting.ts"
Cohesion: 0.10
Nodes (38): githubPRDescription(), initiativeFacts(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+30 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.13
Nodes (21): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+13 more)

### Community 163 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 164 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 165 - "app-config.ts"
Cohesion: 0.27
Nodes (16): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+8 more)

### Community 166 - "cms-handoff/ledger.ts"
Cohesion: 0.22
Nodes (15): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+7 more)

### Community 167 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 168 - "controller-runtime.ts"
Cohesion: 0.12
Nodes (19): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+11 more)

### Community 169 - "cms-source-coverage.ts"
Cohesion: 0.20
Nodes (14): CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance() (+6 more)

### Community 170 - "maintenance/source-comparison.ts"
Cohesion: 0.14
Nodes (16): checkedScope, comparison, descriptor(), immutablePublisherEdition(), parsedDocument, proofMethod, PublisherRead, readPublisherVersion() (+8 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "metadata-review.ts"
Cohesion: 0.29
Nodes (14): verifyAttestedPostWrite(), assertAttestedSelection(), currentAttestedRecheck(), acceptMetadataReview(), currentMetadata(), requireMetadataReview(), verdict(), eventTypes (+6 more)

### Community 173 - "remove-candidate.ts"
Cohesion: 0.13
Nodes (31): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+23 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.27
Nodes (14): savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 175 - "route-activation.ts"
Cohesion: 0.14
Nodes (32): ActiveEntry, RouteEntry, prEditProofRefusal(), appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+24 more)

### Community 176 - "it-request.ts"
Cohesion: 0.16
Nodes (36): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+28 more)

### Community 177 - "native-claim-refusals.ts"
Cohesion: 0.26
Nodes (15): coveredMaintenanceStop(), activeClaim, attempt(), attemptIds(), claimActions, claimReference, claimResponse, completedSeparately() (+7 more)

### Community 178 - "trial-pr-edit.ts"
Cohesion: 0.12
Nodes (47): bindEditPacket(), editPatchTarget(), editPreState(), assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork() (+39 more)

### Community 179 - "landed-fix.ts"
Cohesion: 0.26
Nodes (8): HistorySource, CoveringPull, MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion()

### Community 180 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 181 - "TicketJob"
Cohesion: 0.03
Nodes (156): currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+148 more)

### Community 182 - "draft-provenance.ts"
Cohesion: 0.29
Nodes (13): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+5 more)

### Community 183 - "checkout-status.ts"
Cohesion: 0.13
Nodes (16): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus(), statusForms, assertCompleteStatusTrace(), passive (+8 more)

### Community 184 - "scan.ts"
Cohesion: 0.06
Nodes (85): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+77 more)

### Community 185 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 186 - "sanitize"
Cohesion: 0.44
Nodes (6): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts(), sanitize()

### Community 187 - "observed.ts"
Cohesion: 0.07
Nodes (67): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+59 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (43): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+35 more)

### Community 190 - "GitHubOperations"
Cohesion: 0.36
Nodes (4): GitHubOperations, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 191 - "call-ledger.ts"
Cohesion: 0.29
Nodes (7): add(), addSource(), busiest(), Entry, sourceRows(), Sources, GitHubSource

### Community 192 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 193 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 194 - "restart-stopped-writers.ts"
Cohesion: 0.38
Nodes (8): restartStoppedWriters(), unchangedSinceAccepted(), Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 195 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 196 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.53
Nodes (7): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail(), failedCheckLink()

### Community 197 - "pr-body.ts"
Cohesion: 0.39
Nodes (7): commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR(), PRContent, prContent()

### Community 198 - "readBoundedBytesNoFollowSync"
Cohesion: 0.09
Nodes (31): project, [projectId, jobId, ...extra], assessmentDomain, assessmentSubject(), hash, payload, row, originalWriter() (+23 more)

### Community 199 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 200 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 201 - "ref_node_crypto"
Cohesion: 0.22
Nodes (13): packedConsumerPnpmRepair(), sha256(), evidenceDirectory(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash() (+5 more)

### Community 202 - "delivery-scratch.ts"
Cohesion: 0.23
Nodes (14): cleanOne(), cleanupDeliveryScratch(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry (+6 more)

### Community 203 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (32): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+24 more)

### Community 204 - "project-policy-config.ts"
Cohesion: 0.31
Nodes (7): cmsSourceHandoffPolicy, CmsSourceHandoffPolicy, githubNodeId, githubObjectId, positiveId, policySchema, ProjectPolicyInput

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "merge-reads.cjs"
Cohesion: 0.50
Nodes (3): { execFileSync }, mergeGh(), repositoryRead()

### Community 207 - "local-history.ts"
Cohesion: 0.23
Nodes (16): assertNoCheckoutFilters(), records(), unreadable(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch() (+8 more)

### Community 208 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 209 - "metadata-park-words.ts"
Cohesion: 0.38
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 210 - "verified-ci-retry.ts"
Cohesion: 0.09
Nodes (31): shaPattern, assertQualitySourceBound(), Binding, entry, inventory, qualityBytes(), qualityScriptEvidence(), Read (+23 more)

### Community 211 - "source-observation.ts"
Cohesion: 0.08
Nodes (28): original(), BaselineClaim, IssueEvidence, readBinding(), scannerIssueEvidence(), SourceIssue, maximumSealedCapture, Claim (+20 more)

### Community 212 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 216 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 219 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 220 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 235 - ".transaction"
Cohesion: 0.13
Nodes (28): reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, requestReplan(), reserveReplacement() (+20 more)

### Community 243 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `read-only-stop.ts`, `assertMetadataBinding`, `digest`, `assign-unowned-issue.ts`, `rootArtifact`, `run-retrospective.ts`, `resume-arrivals.ts`, `github-readiness.ts`, `hasUncertainEffects`, `index.ts`, `park-writes.ts`, `coordination.ts`, `promotion-pr.ts`, `github.ts`, `ownedPath`, `incidents/routes.ts`, `.getEffect`, `worker-result.ts`, `command`, `.save`, `knowledge.ts`, `EffectIntent`, `resume-arrivals.ts`, `assignment-poll.ts`, `harnessDelivers`, `workflow-log/assignment.ts`, `ref_node_sqlite`, `lesson-selection.ts`, `dependency-bots/adopt.ts`, `admit-improvement.ts`, `retrospective-subject.ts`, `assignment-prompt.ts`, `scheduled-captures.ts`, `Offices`, `pilot-delivery.ts`, `checkedProjectKey`, `outbox.ts`, `weekly-rollup.ts`, `stopped-record.ts`, `notifications.ts`, `GitHubDelivery`, `cms-handoff/capture.ts`, `agents.ts`, `rejected-draft-push.ts`, `bot-redo/reconcile.ts`, `scoped-reads.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `recover-metadata-park.ts`, `covered-alert/observe.ts`, `time-scope.ts`, `coordination-pump.ts`, `scheduler.ts`, `delivery-retry.ts`, `authorization.ts`, `observe-reservations.ts`, `brain/reader.ts`, `blocker-followups.ts`, `metadata-admission.ts`, `scheduled-work.ts`, `push-credentials.ts`, `intent.ts`, `metadata-context.ts`, `ref_node_path`, `publish-pr.ts`, `Ticket`, `tracking-issue.ts`, `features/workflow.ts`, `engine.ts`, `owned-artifact.ts`, `prompts/conversations.ts`, `identity-runtime.ts`, `activeEffectId`, `jira-stage.ts`, `ticket-evidence.ts`, `features/commands.ts`, `service-health.ts`, `coordination-tick.ts`, `artifacts.ts`, `state-parts.ts`, `backlog-promotion.ts`, `write-boundary.ts`, `ref_zod`, `.emit`, `accessibility-sources.ts`, `OfficeProject`, `marker/recheck.ts`, `source-review-evidence.ts`, `process.ts`, `daily-cto.ts`, `transport.ts`, `observe-github-merges.ts`, `sign-in-unpark.ts`, `conversations/conversations.ts`, `delivery-evidence.ts`, `store/effects.ts`, `stale-own-description.ts`, `HistoryRefusal`, `pr-metadata.ts`, `dependencies.ts`, `shared.ts`, `work.ts`, `session-bridge.ts`, `maintenance/maintenance.ts`, `hours-history.ts`, `cost-ledger.ts`, `judge-resumes.ts`, `proof-comment.ts`, `MaintenanceRun`, `poll-timings.ts`, `pr-observation-graphql.ts`, `goal-reporting.ts`, `cms-handoff/ledger.ts`, `controller-runtime.ts`, `remove-candidate.ts`, `source-review-boundary.ts`, `route-activation.ts`, `it-request.ts`, `native-claim-refusals.ts`, `trial-pr-edit.ts`, `TicketJob`, `draft-provenance.ts`, `observed.ts`, `workflow-audit/audit.ts`, `GitHubOperations`, `pr-body.ts`, `readBoundedBytesNoFollowSync`, `ref_node_crypto`, `delivery-scratch.ts`, `SessionBridge`, `.transaction`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `read-only-stop.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09851551956815115 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `delivery-evidence.ts`, `assertMetadataBinding`, `stale-own-description.ts`, `pr-metadata.ts`, `rootArtifact`, `dependencies.ts`, `github-readiness.ts`, `shared.ts`, `hasUncertainEffects`, `park-writes.ts`, `maintenance/maintenance.ts`, `ownedPath`, `MaintenanceRun`, `resume-arrivals.ts`, `harnessDelivers`, `workflow-log/assignment.ts`, `cms-handoff/ledger.ts`, `admit-improvement.ts`, `Store`, `metadata-review.ts`, `remove-candidate.ts`, `native-claim-refusals.ts`, `outbox.ts`, `trial-pr-edit.ts`, `TicketJob`, `draft-provenance.ts`, `GitHubDelivery`, `observed.ts`, `rejected-draft-push.ts`, `workflow-audit/audit.ts`, `recover-metadata-park.ts`, `covered-alert/observe.ts`, `readBoundedBytesNoFollowSync`, `delivery-retry.ts`, `authorization.ts`, `blocker-followups.ts`, `metadata-admission.ts`, `intent.ts`, `metadata-context.ts`, `ref_node_path`, `source-observation.ts`, `tracking-issue.ts`, `owned-artifact.ts`, `activeEffectId`, `artifacts.ts`, `ref_zod`, `.emit`, `marker/recheck.ts`, `source-review-evidence.ts`, `process.ts`, `trial-packet.ts`, `conversations/conversations.ts`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.046464646464646465 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `delivery-evidence.ts`, `assertMetadataBinding`, `stale-own-description.ts`, `digest`, `officeTime`, `rootArtifact`, `run-retrospective.ts`, `resume-arrivals.ts`, `dependencies.ts`, `hasUncertainEffects`, `recovery-read-scope.ts`, `github-readiness.ts`, `call-scope.ts`, `park-writes.ts`, `shared.ts`, `proof-comment.ts`, `ownedPath`, `github-proof.ts`, `index.tsx`, `goal-reporting.ts`, `resume-arrivals.ts`, `assignment-poll.ts`, `harnessDelivers`, `workflow-log/assignment.ts`, `dependency-bots/adopt.ts`, `admit-improvement.ts`, `Store`, `retrospective-subject.ts`, `metadata-review.ts`, `remove-candidate.ts`, `pilot-delivery.ts`, `outbox.ts`, `landed-fix.ts`, `stopped-record.ts`, `draft-provenance.ts`, `GitHubDelivery`, `scan.ts`, `rejected-draft-push.ts`, `bot-redo/reconcile.ts`, `workflow-audit/audit.ts`, `restart-stopped-writers.ts`, `covered-alert/observe.ts`, `recover-metadata-park.ts`, `coordination-pump.ts`, `readBoundedBytesNoFollowSync`, `delivery-retry.ts`, `pr-body.ts`, `observe-reservations.ts`, `delivery-scratch.ts`, `readiness/failed-check-diagnosis.ts`, `authorization.ts`, `metadata-admission.ts`, `scheduled-work.ts`, `brain/reader.ts`, `blocker-followups.ts`, `metadata-context.ts`, `ref_node_path`, `publish-pr.ts`, `verified-ci-retry.ts`, `owned-artifact.ts`, `activeEffectId`, `jira-stage.ts`, `contracts/failed-check-diagnosis.ts`, `scheduler.ts`, `service-health.ts`, `coordination-tick.ts`, `artifacts.ts`, `backlog-promotion.ts`, `marker/recheck.ts`, `process.ts`, `transport.ts`, `observe-github-merges.ts`, `sign-in-unpark.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05663624120903786 - nodes in this community are weakly interconnected._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.03704417051874679 - nodes in this community are weakly interconnected._