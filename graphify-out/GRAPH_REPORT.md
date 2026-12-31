# Graph Report - the-office  (2026-12-31)

## Corpus Check
- 2088 files · ~977,263 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11680 nodes · 56429 edges · 214 communities (209 shown, 5 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1605 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `54337209`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- read-only-stop.ts
- digest
- MapView.tsx
- officeTime
- reconcile-ci-diagnosis.ts
- agents.ts
- retired-completion.ts
- run-retrospective.ts
- resume-arrivals.ts
- automation-merge.ts
- deliveryInputSha256
- recovery-read-scope.ts
- call-scope.ts
- api-routes.ts
- project-graphql.ts
- investigations/ledger.ts
- repairFreeze
- Library.tsx
- security.ts
- credential-spans.ts
- App.tsx
- paired-tests.ts
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- retrospective-subject.ts
- process.ts
- .save
- review-dependencies.ts
- eligibility.ts
- EffectIntent
- Role
- resume-arrivals.ts
- .emit
- currentAssignment
- display-check.ts
- ref_node_sqlite
- brain/reader.ts
- brain/brain-maintenance.ts
- jira-azure/issue-publication.ts
- copy.ts
- goal-reviews.ts
- assignment-prompt.ts
- incidents.ts
- scheduled-captures.ts
- Offices
- scan.ts
- cx
- checkedProjectKey
- OfficeSnapshot
- weekly-rollup.ts
- credential-spans.ts
- stopped-record.ts
- stage-result-schema.ts
- notifications.ts
- holdReason
- maintenance/maintenance.ts
- refresh-issue-state.cjs
- ref_zod
- run.ts
- record-push.ts
- bot-redo/reconcile.ts
- retry-binding.ts
- ticket-stage-runner.ts
- jira-time.ts
- restoreInPlace
- covered-alert/observe.ts
- time-scope.ts
- writer-admission.ts
- scheduler.ts
- delivery-retry.ts
- sanitize
- observe-reservations.ts
- engine.ts
- time-ledger.ts
- blocker-followups.ts
- original-git.ts
- scheduled-work.ts
- publish-pr.ts
- .activeClaims
- index.ts
- shared.ts
- promotion-pr.ts
- Ticket
- Execute
- features.ts
- Engine
- owned-artifact.ts
- jira-stage.ts
- sign-in-unpark.ts
- .getEffect
- supplemental-assignment.ts
- history-budget.ts
- github-readiness.ts
- ticket-evidence.ts
- features/commands.ts
- local-config.ts
- service-health.ts
- publisher-wait.ts
- retire-backlogged.ts
- interrupted-work-recovery.ts
- preferences-store.ts
- state-parts.ts
- reconcileGitHubWrite
- service-plist.ts
- enrollment-gate.ts
- failed-native-archive.ts
- http/commands.ts
- commit-object.ts
- snapshot-stores.ts
- OfficeProject
- indeterminate
- draft-provenance.ts
- deploy-command.ts
- accessibility-sources.ts
- worker-runtime.ts
- telemetry/report.ts
- on-merge-sync.cjs
- board-preflight.ts
- merge-wiki-sync.cjs
- .transaction
- detail-html.cjs
- daily-cto.ts
- readBoundedBytesNoFollowSync
- observe-github-merges.ts
- projects.ts
- conversations/conversations.ts
- claude-session-context.ts
- audit-plan-candidates.cjs
- readOriginalWriter
- delivery-binding.ts
- deploy-facts.ts
- session-coverage.ts
- windowFor
- TelemetryPanel.tsx
- dependencies.ts
- session-context-client.ts
- ITDeskBlockers.tsx
- compare-handoffs.ts
- work.ts
- session-bridge.ts
- continueAccessOnlyPlan
- hours-history.ts
- cost-ledger.ts
- archive-plan.cjs
- judge-resumes.ts
- wait-idle.ts
- QuestionStepper.tsx
- session-context-file.ts
- unsettledEffects
- retry-entry.ts
- historical-follow-up.ts
- harness-baseline.ts
- command-registry.ts
- poll-timings.ts
- pr-observation-graphql.ts
- routing.cjs
- wiki-graph.cjs
- plans.cjs
- spawn-command.ts
- install-service.mjs
- session-context-file.ts
- unit-test-scope.mjs
- projectData
- recorded-gh-command.ts
- reuse-quality.mjs
- session-scope.ts
- marker-correction.ts
- remove-candidate.ts
- source-review-boundary.ts
- write-boundary.ts
- it-request.ts
- trial-pr-edit.ts
- automation-return.ts
- ref_node_child_process
- github-delivery.ts
- observe-prs.ts
- local-history.ts
- repair.ts
- common.cjs
- excerpts.ts
- knowledge.ts
- reconcile-merges.cjs
- workflow-audit/audit.ts
- release-marker-policy.ts
- coordination.ts
- GitHubOperations
- link-draft-issue.ts
- wiki-check.ts
- push-credentials.ts
- delivery-evidence.ts
- DeploymentFence
- delivery-scratch.ts
- github-check-selection.ts
- retired-links.cjs
- HistoryRefusal
- resume-control.ts
- metadata-park-words.ts
- verified-ci-retry.ts
- useLiveTiming.ts
- validate_pr_body.cjs
- extract-worker.mjs
- extract-worker.mjs
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts
- ref_node_crypto
- validate_wiki_pr_body.cjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 826 edges
2. `TicketJob` - 507 edges
3. `digest()` - 475 edges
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
- `openActions()` --calls--> `actionMatchesProject()`  [EXTRACTED]
  server/conversations/outbox.ts → src/shared.ts
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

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
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (214 total, 5 thin omitted)

### Community 0 - "read-only-stop.ts"
Cohesion: 0.06
Nodes (51): nextAttemptAt(), classifyStop(), historicalQAInterruptions(), ticketHistory(), capacityInterruptedRun(), providerSaid(), applies(), interruptedRunNote() (+43 more)

### Community 1 - "digest"
Cohesion: 0.04
Nodes (167): unsettledFor(), admitPublisherRecovery(), runHarnessStage(), assertParkDecision(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent() (+159 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.05
Nodes (63): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+55 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (127): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+119 more)

### Community 4 - "reconcile-ci-diagnosis.ts"
Cohesion: 0.05
Nodes (70): verifyMergeActions(), file, run, runs, safeComparison(), sha, time, verifySuccessorRun() (+62 more)

### Community 5 - "agents.ts"
Cohesion: 0.05
Nodes (60): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt() (+52 more)

### Community 6 - "retired-completion.ts"
Cohesion: 0.10
Nodes (26): ActionFact, harperReviewed(), maintenanceAction(), BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner() (+18 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (114): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+106 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.04
Nodes (131): metadataParkAction(), ADOPTION_STALLED_MS, backlogPromotionActionFields(), deliveryStopKind(), openActions(), projectOutbox(), item(), readinessFollowupVisible() (+123 more)

### Community 9 - "automation-merge.ts"
Cohesion: 0.14
Nodes (46): majorBranch(), openJobOwner(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), currentMergeChecks() (+38 more)

### Community 10 - "deliveryInputSha256"
Cohesion: 0.04
Nodes (137): recoverCompletedQuota(), reviewedImplementer(), scratchInstructions(), handsOff(), effectiveParkPickup(), DECISION_KINDS, needsDecision(), admitTechnicalReviewPark() (+129 more)

### Community 11 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (47): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+39 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.04
Nodes (71): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+63 more)

### Community 13 - "api-routes.ts"
Cohesion: 0.10
Nodes (36): resumeSwitch(), respond(), server, implementationPreview(), implementationContinuationRoute(), goalHistory(), PORT, apiRoute() (+28 more)

### Community 14 - "project-graphql.ts"
Cohesion: 0.05
Nodes (125): recheckBasePreflight(), Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane(), cardsAtStatus() (+117 more)

### Community 15 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (59): quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaObserver(), quotaOriginal(), originalQuotaReceipts(), outputs, readWriterReceipts() (+51 more)

### Community 16 - "repairFreeze"
Cohesion: 0.06
Nodes (57): replacedReadback(), currentOutbox(), BacklogPromotionAction, WriterReads, ChangeReader, description(), pendingDeliveryChange(), PendingIntent (+49 more)

### Community 17 - "Library.tsx"
Cohesion: 0.08
Nodes (39): KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge() (+31 more)

### Community 18 - "security.ts"
Cohesion: 0.06
Nodes (60): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl() (+52 more)

### Community 19 - "credential-spans.ts"
Cohesion: 0.05
Nodes (75): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+67 more)

### Community 20 - "App.tsx"
Cohesion: 0.03
Nodes (96): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, receiptLabel(), slackMessageStatus(), SlackDeliveryCard() (+88 more)

### Community 21 - "paired-tests.ts"
Cohesion: 0.08
Nodes (45): HarnessControl, withHarnessWork(), ancestry, deferred, nodeCases(), observedCases(), pass, plan (+37 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (60): actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+52 more)

### Community 23 - "index.tsx"
Cohesion: 0.04
Nodes (119): TeamView, lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+111 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.06
Nodes (82): deliveryIntakeBlocker(), assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch (+74 more)

### Community 25 - "deploy.ts"
Cohesion: 0.06
Nodes (88): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+80 more)

### Community 26 - "retrospective-subject.ts"
Cohesion: 0.05
Nodes (70): knowledgeActivity(), knowledgeActivityPage(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap() (+62 more)

### Community 27 - "process.ts"
Cohesion: 0.06
Nodes (72): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+64 more)

### Community 28 - ".save"
Cohesion: 0.06
Nodes (65): assignmentKnowledge(), authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile() (+57 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (63): acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner(), publishDurable(), writeDurableIfAbsent() (+55 more)

### Community 30 - "eligibility.ts"
Cohesion: 0.10
Nodes (32): read(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), casePacket() (+24 more)

### Community 31 - "EffectIntent"
Cohesion: 0.06
Nodes (54): PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number(), same() (+46 more)

### Community 32 - "Role"
Cohesion: 0.12
Nodes (38): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+30 more)

### Community 33 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (71): releaseFunds(), ReleasedBy, writerReleaseEvidence(), canonical(), displayBySubject(), redactEvidence(), assessResumes(), Standing (+63 more)

### Community 34 - ".emit"
Cohesion: 0.06
Nodes (60): requeueSpentPreflight(), recordCandidateCleanup(), cleanupDeliveryScratch(), maintenanceCandidate(), cleanupDue(), retryCandidateCleanup(), BACKLOG_PROMOTION, confirmedGone() (+52 more)

### Community 35 - "currentAssignment"
Cohesion: 0.04
Nodes (135): readBoundResult(), inspect(), readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict() (+127 more)

### Community 36 - "display-check.ts"
Cohesion: 0.08
Nodes (30): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+22 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (67): assessmentSubject(), originalWriter(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity() (+59 more)

### Community 38 - "brain/reader.ts"
Cohesion: 0.09
Nodes (22): AssignmentHints, common, problems, products, relevantNote(), tokens(), vocabulary, BrainGraph (+14 more)

### Community 39 - "brain/brain-maintenance.ts"
Cohesion: 0.09
Nodes (23): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+15 more)

### Community 40 - "jira-azure/issue-publication.ts"
Cohesion: 0.11
Nodes (14): FeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode() (+6 more)

### Community 41 - "copy.ts"
Cohesion: 0.13
Nodes (22): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+14 more)

### Community 42 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (30): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, boundedIntake(), boundedJobs(), boundedMaintenance() (+22 more)

### Community 43 - "assignment-prompt.ts"
Cohesion: 0.12
Nodes (22): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), clearUnblockBrief(), key() (+14 more)

### Community 44 - "incidents.ts"
Cohesion: 0.08
Nodes (55): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, dismissalLapse(), invalidateDismissals(), incidentId() (+47 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.10
Nodes (66): admissionBlocker(), intakeControls(), automaticPickupStatus(), promotionWait(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal() (+58 more)

### Community 46 - "Offices"
Cohesion: 0.17
Nodes (6): LANES, hasUnsavedOfficeMirror(), deliveryTeamQueue(), officeDiagnostics(), Offices, presentDeliveryJob()

### Community 47 - "scan.ts"
Cohesion: 0.12
Nodes (25): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, feed (+17 more)

### Community 48 - "cx"
Cohesion: 0.07
Nodes (67): labels, displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+59 more)

### Community 49 - "checkedProjectKey"
Cohesion: 0.05
Nodes (105): discoveredAuthor(), newWriter(), selectGitHubWriter(), writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted (+97 more)

### Community 50 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (94): githubProgressAction(), firstGitHubMailbox(), OwnerStepItem, ownerStepItems(), signIn(), label(), newerThan(), observed() (+86 more)

### Community 51 - "weekly-rollup.ts"
Cohesion: 0.12
Nodes (28): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+20 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (62): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+54 more)

### Community 54 - "stage-result-schema.ts"
Cohesion: 0.08
Nodes (23): ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, ReleaseWaitSchema, citationFields, correctionFields (+15 more)

### Community 55 - "notifications.ts"
Cohesion: 0.05
Nodes (53): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+45 more)

### Community 56 - "holdReason"
Cohesion: 0.03
Nodes (232): closeoutReceipt(), resumeReviewedMerge(), verifyOriginalLead(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+224 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.04
Nodes (80): qualify(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime() (+72 more)

### Community 58 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 59 - "ref_zod"
Cohesion: 0.04
Nodes (83): commit, comparison, sha, artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry (+75 more)

### Community 60 - "run.ts"
Cohesion: 0.12
Nodes (27): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, effectEvidenceRef(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, workerEvidenceRef(), INVOCATION_SOURCE_REFS (+19 more)

### Community 61 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 62 - "bot-redo/reconcile.ts"
Cohesion: 0.09
Nodes (53): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, retirePreparation(), LINK_RESTORED_AWAITING_OBSERVATION, LinkObservationConflict, linkRepairEpisode() (+45 more)

### Community 63 - "retry-binding.ts"
Cohesion: 0.17
Nodes (21): iso(), planDeliveryRetry(), bindRetry(), freshRetry(), inScope(), queuedDetail(), scopedRetry(), withdrawRetry() (+13 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (79): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+71 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.07
Nodes (51): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+43 more)

### Community 66 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 67 - "covered-alert/observe.ts"
Cohesion: 0.15
Nodes (29): [id, job, ...extra], project, assessOriginal(), privatePath(), coveredAuthority(), matchesCoveredCloseIntent(), landedFix(), observeCoveredAlert() (+21 more)

### Community 68 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 69 - "writer-admission.ts"
Cohesion: 0.17
Nodes (30): pendingCoveredBinding(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+22 more)

### Community 70 - "scheduler.ts"
Cohesion: 0.14
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.14
Nodes (30): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+22 more)

### Community 72 - "sanitize"
Cohesion: 0.07
Nodes (88): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+80 more)

### Community 73 - "observe-reservations.ts"
Cohesion: 0.05
Nodes (99): material(), reservationOutbox(), inheritedOverrides, inspectionEnv, inspectionOverrides(), failedTargetRun(), failing, passing (+91 more)

### Community 74 - "engine.ts"
Cohesion: 0.07
Nodes (36): rememberProviderRecoverySuccess(), checkProvenance(), GitHubMonitor, boardStatusIdentity(), issueBoardValue(), ISSUE_PAGE, isTimestamp(), ListedIssue (+28 more)

### Community 75 - "time-ledger.ts"
Cohesion: 0.14
Nodes (26): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Board, boardHours(), coverageSeconds() (+18 more)

### Community 76 - "blocker-followups.ts"
Cohesion: 0.07
Nodes (72): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+64 more)

### Community 77 - "original-git.ts"
Cohesion: 0.17
Nodes (28): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), hasCommit(), isSha() (+20 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (47): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), deliverySlot(), closeoutRequestResolved() (+39 more)

### Community 79 - "publish-pr.ts"
Cohesion: 0.19
Nodes (18): retryRead(), createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict, publicationRefs(), assertCandidate(), Candidate, Execute (+10 more)

### Community 80 - ".activeClaims"
Cohesion: 0.13
Nodes (23): recoverCTOInput(), interruptedImplementation(), continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision (+15 more)

### Community 81 - "index.ts"
Cohesion: 0.08
Nodes (23): close(), config, itSpecialist, loadedRevision, offices, releaseLock, serviceHealth, snapshot() (+15 more)

### Community 82 - "shared.ts"
Cohesion: 0.03
Nodes (113): ctoInputIdentityMatches(), ctoInputRecovered(), Execute, installDependencies(), major(), removeAdoptedClone(), assessmentDomain, hash (+105 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 84 - "Ticket"
Cohesion: 0.09
Nodes (35): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+27 more)

### Community 85 - "Execute"
Cohesion: 0.04
Nodes (118): Execute, coveredIssueReadback(), closure(), comment(), deliveryHumanHeld(), readBackOrThrow(), AlertIssue, alertIssueBody() (+110 more)

### Community 86 - "features.ts"
Cohesion: 0.05
Nodes (77): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+69 more)

### Community 87 - "Engine"
Cohesion: 0.07
Nodes (24): ResumeProject, Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+16 more)

### Community 88 - "owned-artifact.ts"
Cohesion: 0.04
Nodes (80): BoundedBytes, BoundedRead, done(), readBoundedNoFollow(), reasonOf(), comparable(), EvidenceOutcome, recordRunEvidence() (+72 more)

### Community 89 - "jira-stage.ts"
Cohesion: 0.07
Nodes (49): stagePrompt(), METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), mergeAuthorityNote(), movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions (+41 more)

### Community 90 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (18): MAX_SIGN_IN_UNPARKS, waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 91 - ".getEffect"
Cohesion: 0.08
Nodes (69): hasLaneEffect(), readBackLegacyLane(), Route, CurrentOwner, accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha() (+61 more)

### Community 92 - "supplemental-assignment.ts"
Cohesion: 0.12
Nodes (52): assessMajor(), baseRefusal(), Candidate, verifiedCases(), majorEvidence(), majorSeal(), Step, pairedEvidence() (+44 more)

### Community 93 - "history-budget.ts"
Cohesion: 0.20
Nodes (8): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, ClassifyInput, Execute, read()

### Community 94 - "github-readiness.ts"
Cohesion: 0.12
Nodes (30): NOT_LANDED_SETTLE_MS, reservationEffects(), settlementAssignment(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), automationEffectsRefusal(), guardBoardMerge() (+22 more)

### Community 95 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (31): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+23 more)

### Community 96 - "features/commands.ts"
Cohesion: 0.19
Nodes (30): commandFeature(), reviewQuestions(), automaticIntakeWait(), draftAccessWait(), draftCaptureRetryOption(), draftScopeWait(), failedDraftCapture(), PRIVATE_DRAFT_READY (+22 more)

### Community 97 - "local-config.ts"
Cohesion: 0.08
Nodes (50): AlertContext, assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), projectListScope(), goalEvidencePath() (+42 more)

### Community 98 - "service-health.ts"
Cohesion: 0.10
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), PROJECT_BINDINGS (+16 more)

### Community 99 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 100 - "retire-backlogged.ts"
Cohesion: 0.20
Nodes (11): initialBacklog(), initialManualStart(), ProjectProgress, needsReconciliation(), pickupLane(), placedSince(), retireBacklogged(), STOPPED (+3 more)

### Community 101 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 102 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.09
Nodes (26): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+18 more)

### Community 104 - "reconcileGitHubWrite"
Cohesion: 0.05
Nodes (113): refreshBacklogPromotionOutbox(), assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold, CheckoutSource, currentCheckoutOwner(), recordCheckoutHold() (+105 more)

### Community 105 - "service-plist.ts"
Cohesion: 0.08
Nodes (29): [cmd,...rawArgs], runningRevision(), runningRevision(), AppTrialCommandIO, ROOT, runtimeRevision(), BUILD_ENV, buildRelease() (+21 more)

### Community 106 - "enrollment-gate.ts"
Cohesion: 0.22
Nodes (20): discoveryPrompt(), planPrompt(), currentApproval(), featureGate(), predecessorComplete(), planningContext(), recoveryHeld(), DeliveryPreflight (+12 more)

### Community 107 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (52): dailyCheckpointRoute(), Project, file, project, root, projectById(), checkFailedNative(), completedClaim() (+44 more)

### Community 108 - "http/commands.ts"
Cohesion: 0.06
Nodes (53): configureNotices(), noticeState(), retryRecipientLookup(), boardPreflightCandidate(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMarkerReview() (+45 more)

### Community 109 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "OfficeProject"
Cohesion: 0.20
Nodes (15): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+7 more)

### Community 112 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 113 - "draft-provenance.ts"
Cohesion: 0.18
Nodes (19): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+11 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.12
Nodes (31): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+23 more)

### Community 115 - "accessibility-sources.ts"
Cohesion: 0.04
Nodes (120): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assignedAsExpected() (+112 more)

### Community 116 - "worker-runtime.ts"
Cohesion: 0.03
Nodes (99): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), assignmentQuery(), assignmentSubject(), dispatchExposure(), prepareExposure(), appliesAtStage(), Bucket (+91 more)

### Community 117 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 118 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 119 - "board-preflight.ts"
Cohesion: 0.06
Nodes (107): BasePreflightBoardRetry, basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite() (+99 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - ".transaction"
Cohesion: 0.12
Nodes (18): featureById(), helperTelemetry(), publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), helperInstallation(), observeHelperGroups() (+10 more)

### Community 122 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 123 - "daily-cto.ts"
Cohesion: 0.05
Nodes (35): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest() (+27 more)

### Community 124 - "readBoundedBytesNoFollowSync"
Cohesion: 0.07
Nodes (47): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, readWorkflowBinary(), supportedGh, captureWorkflowLog(), writerGap() (+39 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 126 - "projects.ts"
Cohesion: 0.17
Nodes (14): intakeLocation(), LEGACY_JIRA_CONNECTION, ProjectInput, ownProjectBindings(), explicitBindings(), configuredProjects(), defaultProjectId, DeliverySlot (+6 more)

### Community 127 - "conversations/conversations.ts"
Cohesion: 0.05
Nodes (57): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+49 more)

### Community 128 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "readOriginalWriter"
Cohesion: 0.27
Nodes (9): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, readOriginalWriter(), inventory(), readArtifact() (+1 more)

### Community 131 - "delivery-binding.ts"
Cohesion: 0.39
Nodes (6): approvedDelivery(), bindDelivery(), featureEffectGate(), bindFeature(), verifyFeatureEnhance(), JiraFeaturePublisher

### Community 132 - "deploy-facts.ts"
Cohesion: 0.25
Nodes (7): Commit, DeployStatus, Digest, RollbackFacts, commit, LegacyRepairBinding, path

### Community 133 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 134 - "windowFor"
Cohesion: 0.43
Nodes (7): carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 135 - "TelemetryPanel.tsx"
Cohesion: 0.24
Nodes (17): BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles(), command() (+9 more)

### Community 136 - "dependencies.ts"
Cohesion: 0.13
Nodes (36): notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), AttestedCloseoutWait, harnessCloseout(), adoptedQuotaWriter(), incompleteDeliveryWriters() (+28 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 138 - "ITDeskBlockers.tsx"
Cohesion: 0.15
Nodes (21): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics() (+13 more)

### Community 139 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 140 - "work.ts"
Cohesion: 0.08
Nodes (35): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+27 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 142 - "continueAccessOnlyPlan"
Cohesion: 0.48
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 143 - "hours-history.ts"
Cohesion: 0.10
Nodes (34): operatorRollbackCredential(), Finding, Attempt, spentHours(), Project, Registry, ticketNumber(), correctedPublication() (+26 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.19
Nodes (24): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+16 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (54): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent(), IncidentLedger (+46 more)

### Community 147 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 148 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "unsettledEffects"
Cohesion: 0.12
Nodes (24): draftStoppedByInvestigation(), isInvestigationClaim(), BOARD_STOP, boardOnly(), DraftAdmission, draftRetryAdmission(), NOT_AT_TARGET, ref() (+16 more)

### Community 151 - "retry-entry.ts"
Cohesion: 0.19
Nodes (19): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+11 more)

### Community 152 - "historical-follow-up.ts"
Cohesion: 0.05
Nodes (81): OPERATOR_LOGIN, captureFollowUpFailure(), missingFollowUpReport(), originalFollowUp(), check(), requireEvidence(), stoppedFollowUpWithoutReport(), cardSchema (+73 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 155 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 156 - "poll-timings.ts"
Cohesion: 0.13
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (56): timeout, withGitHubOperation(), responseBody(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError (+48 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.09
Nodes (33): observeBinaryWrite(), childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline(), exitFailure(), inactivityWatch(), At (+25 more)

### Community 163 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 164 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 167 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 168 - "projectData"
Cohesion: 0.29
Nodes (6): project, [projectId, jobId, ...extra], projectData(), realMachine(), launchDomain(), servicePlistPath()

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "marker-correction.ts"
Cohesion: 0.06
Nodes (68): CheckoutMismatch, readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), Candidate (+60 more)

### Community 173 - "remove-candidate.ts"
Cohesion: 0.15
Nodes (25): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+17 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.11
Nodes (31): sourceGap, priorComparisons(), savedSourceEvidence(), readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider (+23 more)

### Community 175 - "write-boundary.ts"
Cohesion: 0.03
Nodes (115): CARD_ADD_RETRY_MS, cardAdd(), finishedOwner(), lastRead, settleCardAdds(), ActiveEntry, effectId(), entry() (+107 more)

### Community 176 - "it-request.ts"
Cohesion: 0.14
Nodes (39): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), decisionHistory(), HISTORY_RULE, existingItHandoff(), queueItHandoff() (+31 more)

### Community 178 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (110): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+102 more)

### Community 179 - "automation-return.ts"
Cohesion: 0.14
Nodes (18): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+10 more)

### Community 180 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 181 - "github-delivery.ts"
Cohesion: 0.03
Nodes (166): currentBoundWorker(), readBoundRecovery(), findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore(), leadOpenIds() (+158 more)

### Community 182 - "observe-prs.ts"
Cohesion: 0.26
Nodes (16): resumeProviderReviews(), observe(), checksReadAgain(), applyReviewWait(), executing(), readReviewWait(), ReviewWait, reviewWait() (+8 more)

### Community 183 - "local-history.ts"
Cohesion: 0.14
Nodes (19): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+11 more)

### Community 184 - "repair.ts"
Cohesion: 0.09
Nodes (55): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), check, commit (+47 more)

### Community 185 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 186 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 187 - "knowledge.ts"
Cohesion: 0.05
Nodes (102): positiveProviderId(), assessments(), forLesson(), chatRecords(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot(), lessonForProject() (+94 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (48): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+40 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "coordination.ts"
Cohesion: 0.07
Nodes (33): savePickup(), compatible(), dependencyCompletionKey(), issueKey(), observePrerequisites(), validatePrerequisites(), captureDeliveryFailures(), freezePrerequisites() (+25 more)

### Community 192 - "GitHubOperations"
Cohesion: 0.36
Nodes (4): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint()

### Community 194 - "link-draft-issue.ts"
Cohesion: 0.16
Nodes (21): pendingQuotaBaseRecovery(), assertDraftClaimHistory(), DRAFT_COMMENT_REFUSAL, draftCommentOmitted(), omissionBinding(), omissionId(), protectedOriginalClaim(), recordDraftCommentOmission() (+13 more)

### Community 195 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 196 - "push-credentials.ts"
Cohesion: 0.33
Nodes (10): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+2 more)

### Community 198 - "delivery-evidence.ts"
Cohesion: 0.19
Nodes (21): followupAction(), activationContext(), bindDeliveryRequest(), currentQASelection(), deliveryEvidence(), directStage(), exactRequestVisit(), hasNativeVisit() (+13 more)

### Community 199 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 202 - "delivery-scratch.ts"
Cohesion: 0.27
Nodes (13): cleanOne(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry, detachedPath() (+5 more)

### Community 203 - "github-check-selection.ts"
Cohesion: 0.06
Nodes (68): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+60 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 207 - "HistoryRefusal"
Cohesion: 0.12
Nodes (34): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+26 more)

### Community 208 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 209 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 210 - "verified-ci-retry.ts"
Cohesion: 0.09
Nodes (31): assertQualitySourceBound(), Binding, entry, inventory, qualityBytes(), qualityScriptEvidence(), Read, sha (+23 more)

### Community 212 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 235 - "ref_node_crypto"
Cohesion: 0.12
Nodes (24): ConversationRetry, reconcileConversation(), packedConsumerPnpmRepair(), sha256(), featureItemComplete(), reconcileFeatureCompletion(), reserveReplacement(), classifyFeatureFailure() (+16 more)

### Community 243 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `read-only-stop.ts`, `digest`, `reconcile-ci-diagnosis.ts`, `agents.ts`, `retired-completion.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `automation-merge.ts`, `deliveryInputSha256`, `call-scope.ts`, `api-routes.ts`, `project-graphql.ts`, `investigations/ledger.ts`, `repairFreeze`, `security.ts`, `paired-tests.ts`, `incidents/routes.ts`, `ref_node_fs`, `deploy.ts`, `retrospective-subject.ts`, `process.ts`, `.save`, `eligibility.ts`, `EffectIntent`, `resume-arrivals.ts`, `.emit`, `currentAssignment`, `ref_node_sqlite`, `brain/reader.ts`, `brain/brain-maintenance.ts`, `jira-azure/issue-publication.ts`, `copy.ts`, `goal-reviews.ts`, `assignment-prompt.ts`, `scheduled-captures.ts`, `Offices`, `checkedProjectKey`, `OfficeSnapshot`, `weekly-rollup.ts`, `stopped-record.ts`, `notifications.ts`, `holdReason`, `maintenance/maintenance.ts`, `ref_zod`, `run.ts`, `record-push.ts`, `bot-redo/reconcile.ts`, `retry-binding.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `covered-alert/observe.ts`, `time-scope.ts`, `writer-admission.ts`, `scheduler.ts`, `delivery-retry.ts`, `sanitize`, `observe-reservations.ts`, `engine.ts`, `time-ledger.ts`, `blocker-followups.ts`, `original-git.ts`, `scheduled-work.ts`, `publish-pr.ts`, `.activeClaims`, `promotion-pr.ts`, `Ticket`, `Execute`, `features.ts`, `Engine`, `owned-artifact.ts`, `jira-stage.ts`, `sign-in-unpark.ts`, `.getEffect`, `supplemental-assignment.ts`, `history-budget.ts`, `github-readiness.ts`, `ticket-evidence.ts`, `features/commands.ts`, `retire-backlogged.ts`, `interrupted-work-recovery.ts`, `state-parts.ts`, `reconcileGitHubWrite`, `enrollment-gate.ts`, `failed-native-archive.ts`, `http/commands.ts`, `OfficeProject`, `indeterminate`, `draft-provenance.ts`, `accessibility-sources.ts`, `worker-runtime.ts`, `board-preflight.ts`, `.transaction`, `daily-cto.ts`, `readBoundedBytesNoFollowSync`, `observe-github-merges.ts`, `conversations/conversations.ts`, `delivery-binding.ts`, `dependencies.ts`, `ITDeskBlockers.tsx`, `work.ts`, `session-bridge.ts`, `hours-history.ts`, `cost-ledger.ts`, `judge-resumes.ts`, `unsettledEffects`, `retry-entry.ts`, `historical-follow-up.ts`, `poll-timings.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `remove-candidate.ts`, `source-review-boundary.ts`, `write-boundary.ts`, `it-request.ts`, `trial-pr-edit.ts`, `automation-return.ts`, `github-delivery.ts`, `knowledge.ts`, `coordination.ts`, `GitHubOperations`, `link-draft-issue.ts`, `push-credentials.ts`, `delivery-evidence.ts`, `delivery-scratch.ts`, `github-check-selection.ts`, `HistoryRefusal`, `ref_node_crypto`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `read-only-stop.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06393442622950819 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `readOriginalWriter`, `reconcile-ci-diagnosis.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `automation-merge.ts`, `deliveryInputSha256`, `dependencies.ts`, `project-graphql.ts`, `investigations/ledger.ts`, `retry-entry.ts`, `historical-follow-up.ts`, `eligibility.ts`, `.emit`, `currentAssignment`, `ref_node_sqlite`, `copy.ts`, `marker-correction.ts`, `OfficeSnapshot`, `trial-pr-edit.ts`, `github-delivery.ts`, `holdReason`, `maintenance/maintenance.ts`, `knowledge.ts`, `ref_zod`, `record-push.ts`, `release-marker-policy.ts`, `workflow-audit/audit.ts`, `covered-alert/observe.ts`, `wiki-check.ts`, `delivery-evidence.ts`, `sanitize`, `github-check-selection.ts`, `scheduled-work.ts`, `publish-pr.ts`, `.activeClaims`, `shared.ts`, `Execute`, `owned-artifact.ts`, `supplemental-assignment.ts`, `failed-native-archive.ts`, `draft-provenance.ts`, `accessibility-sources.ts`, `worker-runtime.ts`, `board-preflight.ts`, `conversations/conversations.ts`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.03673549655850541 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `digest`, `delivery-binding.ts`, `reconcile-ci-diagnosis.ts`, `officeTime`, `run-retrospective.ts`, `resume-arrivals.ts`, `dependencies.ts`, `deliveryInputSha256`, `recovery-read-scope.ts`, `automation-merge.ts`, `call-scope.ts`, `project-graphql.ts`, `investigations/ledger.ts`, `repairFreeze`, `paired-tests.ts`, `unsettledEffects`, `retry-entry.ts`, `index.tsx`, `retrospective-subject.ts`, `eligibility.ts`, `resume-arrivals.ts`, `.emit`, `currentAssignment`, `brain/reader.ts`, `goal-reviews.ts`, `marker-correction.ts`, `remove-candidate.ts`, `scan.ts`, `trial-pr-edit.ts`, `automation-return.ts`, `OfficeSnapshot`, `github-delivery.ts`, `observe-prs.ts`, `stopped-record.ts`, `holdReason`, `maintenance/maintenance.ts`, `record-push.ts`, `bot-redo/reconcile.ts`, `retry-binding.ts`, `coordination.ts`, `link-draft-issue.ts`, `covered-alert/observe.ts`, `writer-admission.ts`, `scheduler.ts`, `delivery-retry.ts`, `sanitize`, `observe-reservations.ts`, `delivery-scratch.ts`, `github-check-selection.ts`, `delivery-evidence.ts`, `original-git.ts`, `scheduled-work.ts`, `HistoryRefusal`, `publish-pr.ts`, `verified-ci-retry.ts`, `Execute`, `jira-stage.ts`, `sign-in-unpark.ts`, `.getEffect`, `supplemental-assignment.ts`, `github-readiness.ts`, `retire-backlogged.ts`, `interrupted-work-recovery.ts`, `reconcileGitHubWrite`, `enrollment-gate.ts`, `draft-provenance.ts`, `worker-runtime.ts`, `board-preflight.ts`, `readBoundedBytesNoFollowSync`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05101807366735301 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05934959349593496 - nodes in this community are weakly interconnected._