# Graph Report - the-office  (2026-12-24)

## Corpus Check
- 1974 files · ~895,035 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10871 nodes · 51516 edges · 222 communities (212 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1502 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `87b106f1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- Role
- holdReason
- officeTime
- bot-redo/reconcile.ts
- hasUncertainEffects
- assignment-poll.ts
- blocker-followups.ts
- index.tsx
- run-retrospective.ts
- weekly-rollup.ts
- park-writes.ts
- MapView.tsx
- own-work.ts
- App.tsx
- knowledge.ts
- EffectIntent
- work.ts
- decide-review.ts
- jira-azure/issue-publication.ts
- retrospective-subject.ts
- DailyCTO.tsx
- coordination.ts
- link-draft-issue.ts
- reconcileGitHubWrite
- notifications.ts
- jiraBinding
- github-delivery.ts
- redactEvidence
- knowledge/routes.ts
- judge-resumes.ts
- cost-ledger.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- admit-improvement.ts
- offices.ts
- restart-writer.ts
- agents.ts
- ref_node_sqlite
- OfficeProject
- Ticket
- MaintenanceRun
- control-store.ts
- indeterminate
- incidents.ts
- qa/assignment.ts
- github-proof.ts
- deploy-command.ts
- Offices
- github-context.ts
- stopped-record.ts
- it-specialist.ts
- windowFor
- StageResult
- pr-observation-graphql.ts
- features/commands.ts
- refresh-evidence.ts
- failed-native-archive.ts
- github-readiness.ts
- routing.ts
- conversations/conversations.ts
- retired-completion.ts
- project-graphql.ts
- Inspector.tsx
- vendor-issue.ts
- .emit
- OfficeScene.tsx
- goal-reviews.ts
- ServiceHealthPanel.tsx
- process.ts
- DeploymentFence
- display-check.ts
- unpublished-candidate.ts
- RateLimitSamples
- credential-patterns.ts
- scoped-reads.ts
- pre-tool-vendor-readback.ts
- .getEffect
- constellation-runtime.ts
- run.ts
- outbox.ts
- scheduled-lesson-coverage.ts
- route-activation.ts
- GitHubDelivery
- delivery-retry.ts
- original-git.ts
- owner-merged-stopped.ts
- source-scan-archive.ts
- bot-redo/ledger.ts
- trial-pr-edit.ts
- poll-timings.ts
- time-readback.ts
- scheduled-captures.ts
- service-health.ts
- accessibility-sources.ts
- features.ts
- github-workflows.ts
- time-scope.ts
- move-aside.ts
- recorded-gh-command.ts
- inspect.ts
- pr-observation-graphql.ts
- marker-correction.ts
- RecoveryReadEvidence
- .activeClaims
- observe-github-merges.ts
- call-scope.ts
- refresh-issue-state.cjs
- jira-time.ts
- wiki-graph.cjs
- routing.cjs
- snapshot-stores.ts
- recovery-read-scope.ts
- original-cache.ts
- on-merge-sync.cjs
- audit-plan-candidates.cjs
- covered-alert/observe.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- model-routes.ts
- owned-artifact.ts
- investigations/ledger.ts
- write-boundary.ts
- sign-in-unpark.ts
- projects.ts
- shared.ts
- audit.ts
- workflow-log/assignment.ts
- pre-tool-command-inventory.ts
- local-config.ts
- command
- delivery-binding.ts
- project-bindings-config.ts
- harness-baseline.ts
- session-context-file.ts
- pre-tool-vendor-proof.ts
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- azure.ts
- retired-links.cjs
- run-accounting.ts
- it-request.ts
- pnpm-age-violation.ts
- digest
- enrollment-gate.ts
- preferences-store.ts
- cx
- readiness/failed-check-diagnosis.ts
- credential-spans.ts
- ref_zod
- security.ts
- common.cjs
- session-scope.ts
- recorded-gh-command.ts
- publisher-wait.ts
- ref_node_url
- claude-session-inventory.ts
- brain/brain-maintenance.ts
- request.ts
- file-lesson-issue.ts
- deliveryInputSha256
- Execute
- team-conversation-pump.ts
- reconcile-merges.cjs
- record-push.ts
- publish-pr.ts
- json-layers.ts
- ref_node_child_process
- OfficeConfigView.tsx
- config.ts
- bare-value.ts
- lifecycle/contract.ts
- scan.ts
- postProofComment
- transport.ts
- spawn-command.ts
- harnessDelivers
- incidents/routes.ts
- daily-cto.ts
- session-inventory-worker.ts
- deploy-plan.ts
- telemetry/report.ts
- validate_pr_body.cjs
- authorization.ts
- session-coverage.ts
- release-marker-policy.ts
- cms-handoff/ledger.ts
- detail-html.cjs
- compare-handoffs.ts
- engine.ts
- serve-graph.cjs
- scheduler.ts
- index.ts
- SessionBridge
- validate_wiki_pr_body.cjs
- incident-command.ts
- wiki-check.ts
- intent.ts
- CommandRegistry
- scan
- ProjectProgress
- merge-reads.cjs
- document.ts
- .transaction
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- packed-consumer-pnpm.ts
- checkout-status.ts
- observe-metadata-patch.ts
- hours-history.ts
- current-checks-failed.ts
- ref_node_path
- controller-runtime.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 771 edges
2. `TicketJob` - 462 edges
3. `digest()` - 399 edges
4. `GitHubDelivery` - 248 edges
5. `command()` - 216 edges
6. `holdReason()` - 197 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 165 edges
9. `StageResult` - 158 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts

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
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (222 total, 10 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (58): conversationResolved(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), settledSlackReadback() (+50 more)

### Community 1 - "Role"
Cohesion: 0.11
Nodes (40): label(), personaContext(), Experience, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId (+32 more)

### Community 2 - "holdReason"
Cohesion: 0.06
Nodes (65): dispatchLeadAssessment(), unadmitted(), MetadataDecision, partialLocalCleanupCandidate(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence() (+57 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (109): officeTime(), Outbox(), FeatureConversation(), FeatureList(), FeatureOverview(), FeatureWorkspace(), phases, labels (+101 more)

### Community 4 - "bot-redo/reconcile.ts"
Cohesion: 0.25
Nodes (18): MISSING_NATIVE_LINK, retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE (+10 more)

### Community 5 - "hasUncertainEffects"
Cohesion: 0.05
Nodes (127): assertParkDecision(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt() (+119 more)

### Community 6 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (74): currentOutbox(), cleanupDeliveryScratch(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+66 more)

### Community 7 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), priorConversationResolution(), recoverItHandoff() (+47 more)

### Community 8 - "index.tsx"
Cohesion: 0.06
Nodes (93): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply() (+85 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (116): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), Origin, prepareSuggestion() (+108 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (44): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating() (+36 more)

### Community 11 - "park-writes.ts"
Cohesion: 0.08
Nodes (79): ProjectCard, admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), effectiveParkPickup() (+71 more)

### Community 12 - "MapView.tsx"
Cohesion: 0.06
Nodes (64): KnowledgeActivity, KnowledgeEdge, KnowledgeNode, ApprovalPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments() (+56 more)

### Community 13 - "own-work.ts"
Cohesion: 0.13
Nodes (24): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses() (+16 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (68): TeamView, activity, modes, TeamSettings(), TrialSummary(), keyOf(), LessonReviewProvider(), finish() (+60 more)

### Community 15 - "knowledge.ts"
Cohesion: 0.05
Nodes (91): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+83 more)

### Community 16 - "EffectIntent"
Cohesion: 0.04
Nodes (107): cleanupDue(), coveredIssueReadback(), closure(), comment(), AlertContext, CommentIntent, CommentReceipt, ProofComment (+99 more)

### Community 17 - "work.ts"
Cohesion: 0.11
Nodes (22): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+14 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (103): writerOutbox(), jiraQueueProgress(), nextStage(), clockOptions, day, Instant, milliseconds, minutes (+95 more)

### Community 19 - "jira-azure/issue-publication.ts"
Cohesion: 0.12
Nodes (13): intakeJql(), intakeLocation(), Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText() (+5 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (49): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+41 more)

### Community 21 - "DailyCTO.tsx"
Cohesion: 0.21
Nodes (12): officeDate(), evidenceText(), field(), jsonString(), opening(), CTOReview(), goalState, DailyCTO() (+4 more)

### Community 22 - "coordination.ts"
Cohesion: 0.05
Nodes (70): MergeNotifications, reconcileNoticeConfirmations(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+62 more)

### Community 23 - "link-draft-issue.ts"
Cohesion: 0.10
Nodes (34): pendingQuotaBaseRecovery(), CARD_STATUS_QUERY, publicationClosingQuery, publishedClosingIssues(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead() (+26 more)

### Community 24 - "reconcileGitHubWrite"
Cohesion: 0.04
Nodes (119): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+111 more)

### Community 25 - "notifications.ts"
Cohesion: 0.04
Nodes (67): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+59 more)

### Community 26 - "jiraBinding"
Cohesion: 0.05
Nodes (76): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+68 more)

### Community 27 - "github-delivery.ts"
Cohesion: 0.04
Nodes (124): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds() (+116 more)

### Community 28 - "redactEvidence"
Cohesion: 0.10
Nodes (31): deliveryRetryDecisions(), sourceVersions(), lastFailedMailCheck(), lastMailCheckOutcome(), observeProjects(), OfficeObservation, Projected, AWS_KEY_ID (+23 more)

### Community 29 - "knowledge/routes.ts"
Cohesion: 0.06
Nodes (39): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+31 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (49): absent(), IncidentLedger, replayed(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress() (+41 more)

### Community 31 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (26): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+18 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (53): [cmd,...rawArgs], AppTrialCommandIO, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document (+45 more)

### Community 33 - "deploy.ts"
Cohesion: 0.08
Nodes (54): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, abandon(), advance(), DeployContext, DeployTimings (+46 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.08
Nodes (85): coveredAuthority(), DeliveryAuthorityInput, compatible(), dependencyEligibility(), validatePrerequisites(), canonical(), displayBySubject(), assessResumes() (+77 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.08
Nodes (59): initiativePolicy, Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches(), improvementEligible() (+51 more)

### Community 36 - "offices.ts"
Cohesion: 0.05
Nodes (90): ConversationRetry, reconcileConversation(), commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy() (+82 more)

### Community 37 - "restart-writer.ts"
Cohesion: 0.09
Nodes (42): quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), requireEmptyWriter(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+34 more)

### Community 38 - "agents.ts"
Cohesion: 0.03
Nodes (71): followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, declaredReviewInputSchema, REPAIR_DIAGNOSIS (+63 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (81): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row, originalWriter() (+73 more)

### Community 40 - "OfficeProject"
Cohesion: 0.15
Nodes (18): IntakeView, concernsInvestigation(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief() (+10 more)

### Community 41 - "Ticket"
Cohesion: 0.03
Nodes (126): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), reroute(), stageNeeded(), classifyStop(), stopReason() (+118 more)

### Community 42 - "MaintenanceRun"
Cohesion: 0.11
Nodes (27): defaultPickupStatus(), closingPull(), unrelatedStoppedNightly(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), cmsOwns(), maintenanceIntakeOwner() (+19 more)

### Community 43 - "control-store.ts"
Cohesion: 0.07
Nodes (32): DATA, redactedText(), checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, LARGE_KEY_CHARS (+24 more)

### Community 44 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 45 - "incidents.ts"
Cohesion: 0.09
Nodes (48): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), incidentId(), mailboxFreeze() (+40 more)

### Community 46 - "qa/assignment.ts"
Cohesion: 0.11
Nodes (28): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+20 more)

### Community 47 - "github-proof.ts"
Cohesion: 0.19
Nodes (11): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), positive (+3 more)

### Community 48 - "deploy-command.ts"
Cohesion: 0.07
Nodes (61): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+53 more)

### Community 49 - "Offices"
Cohesion: 0.11
Nodes (6): QuestionNotifications, connectInitiative(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 50 - "github-context.ts"
Cohesion: 0.07
Nodes (56): scratchInstructions(), removeAdoptedClone(), namedRepairIds(), reviewInstructions(), deliveryTask(), Execute, readSuppliedInstructions(), SUPPLIED_INSTRUCTIONS_LIMIT (+48 more)

### Community 51 - "stopped-record.ts"
Cohesion: 0.07
Nodes (59): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, MailCheckOutcome, normalizeCause() (+51 more)

### Community 52 - "it-specialist.ts"
Cohesion: 0.15
Nodes (20): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery() (+12 more)

### Community 53 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 54 - "StageResult"
Cohesion: 0.08
Nodes (36): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, readOriginalWriter(), inventory(), readArtifact() (+28 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "features/commands.ts"
Cohesion: 0.19
Nodes (33): commandFeature(), reviewQuestions(), automaticIntakeWait(), confirmBrief(), privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption(), draftInputDigest() (+25 more)

### Community 57 - "refresh-evidence.ts"
Cohesion: 0.11
Nodes (34): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+26 more)

### Community 58 - "failed-native-archive.ts"
Cohesion: 0.05
Nodes (53): [id, job, ...extra], project, dailyCheckpointRoute(), Project, file, project, root, projectById() (+45 more)

### Community 59 - "github-readiness.ts"
Cohesion: 0.06
Nodes (70): resumeProviderReviews(), observe(), currentAttestedRecheck(), approveMerge(), assertAutomationAuthority(), routeAutomationMerge(), checkJobAgreement(), isKnownCheckStatus() (+62 more)

### Community 60 - "routing.ts"
Cohesion: 0.10
Nodes (24): LOCAL_BINDINGS, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+16 more)

### Community 61 - "conversations/conversations.ts"
Cohesion: 0.09
Nodes (20): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+12 more)

### Community 62 - "retired-completion.ts"
Cohesion: 0.13
Nodes (20): BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion (+12 more)

### Community 63 - "project-graphql.ts"
Cohesion: 0.06
Nodes (97): resumeBasePreflightBoard(), recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName() (+89 more)

### Community 64 - "Inspector.tsx"
Cohesion: 0.13
Nodes (27): BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), InspectorProps, breadcrumb(), DrawerEntry, drawerPageState() (+19 more)

### Community 65 - "vendor-issue.ts"
Cohesion: 0.08
Nodes (36): FeaturePublisher, PublicationReceipt, publishFeature(), GitHubIssuePublisher, hasIssueBody(), number(), same(), normalized() (+28 more)

### Community 66 - ".emit"
Cohesion: 0.07
Nodes (72): laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection, sha, correlatedBuild() (+64 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (62): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+54 more)

### Community 68 - "goal-reviews.ts"
Cohesion: 0.21
Nodes (15): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+7 more)

### Community 69 - "ServiceHealthPanel.tsx"
Cohesion: 0.09
Nodes (40): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth() (+32 more)

### Community 70 - "process.ts"
Cohesion: 0.07
Nodes (57): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+49 more)

### Community 71 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 72 - "display-check.ts"
Cohesion: 0.09
Nodes (29): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+21 more)

### Community 73 - "unpublished-candidate.ts"
Cohesion: 0.14
Nodes (20): readQuotaCandidate(), CheckoutMismatch, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+12 more)

### Community 74 - "RateLimitSamples"
Cohesion: 0.11
Nodes (9): bindGitHubRunner(), GitHubCalls, AppPrincipals, credentialOptions(), QuotaGovernor, iso(), of(), RateLimitSamples (+1 more)

### Community 75 - "credential-patterns.ts"
Cohesion: 0.11
Nodes (17): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+9 more)

### Community 76 - "scoped-reads.ts"
Cohesion: 0.29
Nodes (8): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, ScopedReadFacts, EditReceipt

### Community 77 - "pre-tool-vendor-readback.ts"
Cohesion: 0.21
Nodes (16): ProducedIssue, inspectHistoricalCommands(), bindOriginalComments(), comment, providerId, readOriginalComments(), must(), proveOriginalFollowUp() (+8 more)

### Community 78 - ".getEffect"
Cohesion: 0.06
Nodes (95): settledBasePreflightWrite(), readQuotaEffects(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+87 more)

### Community 79 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (36): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+28 more)

### Community 80 - "run.ts"
Cohesion: 0.12
Nodes (24): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_FIX_PROMPT (+16 more)

### Community 81 - "outbox.ts"
Cohesion: 0.05
Nodes (60): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+52 more)

### Community 82 - "scheduled-lesson-coverage.ts"
Cohesion: 0.18
Nodes (18): assessLessonGap(), assessment, sentence, checkExistingWork(), coverageHead(), read(), verifyCitation(), checkTarget() (+10 more)

### Community 83 - "route-activation.ts"
Cohesion: 0.07
Nodes (62): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+54 more)

### Community 84 - "GitHubDelivery"
Cohesion: 0.07
Nodes (41): assertOriginal(), assertQuotaEffectsSettled(), recoverCompletedQuota(), GitHubDelivery, assertUnpublishedEffects(), Assessment, bindDiscoveryResume(), diagnosticProof() (+33 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.06
Nodes (82): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), basePreflightClaim(), liveBasePreflightClaim() (+74 more)

### Community 86 - "original-git.ts"
Cohesion: 0.14
Nodes (37): Classification, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+29 more)

### Community 87 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 88 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (21): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+13 more)

### Community 89 - "bot-redo/ledger.ts"
Cohesion: 0.21
Nodes (21): observeFailedMergeChecks(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), CurrentChecksFailed, adoptionFor(), belongsTo() (+13 more)

### Community 90 - "trial-pr-edit.ts"
Cohesion: 0.07
Nodes (77): conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), QualifyEntry, bindEditPacket(), BoundEditTrial, editPatchTarget() (+69 more)

### Community 91 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 92 - "time-readback.ts"
Cohesion: 0.10
Nodes (27): Attempt, correctionAttempted(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts() (+19 more)

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (59): automaticPickupStatus(), promotionWait(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+51 more)

### Community 94 - "service-health.ts"
Cohesion: 0.09
Nodes (28): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), PROJECT_BINDINGS (+20 more)

### Community 95 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (91): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assertActionableFinding() (+83 more)

### Community 96 - "features.ts"
Cohesion: 0.08
Nodes (41): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+33 more)

### Community 97 - "github-workflows.ts"
Cohesion: 0.15
Nodes (20): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+12 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.10
Nodes (42): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+34 more)

### Community 99 - "move-aside.ts"
Cohesion: 0.31
Nodes (15): protectIgnoredFiles(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval(), purgeDisposal() (+7 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (49): withGitHubOperation(), responseBody(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody() (+41 more)

### Community 103 - "marker-correction.ts"
Cohesion: 0.08
Nodes (53): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+45 more)

### Community 105 - ".activeClaims"
Cohesion: 0.08
Nodes (38): unresolvedVerification(), externalPlanGap(), OwnershipRead, Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan() (+30 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.07
Nodes (51): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+43 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.09
Nodes (38): twgProfile(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+30 more)

### Community 110 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 113 - "recovery-read-scope.ts"
Cohesion: 0.09
Nodes (47): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned() (+39 more)

### Community 114 - "original-cache.ts"
Cohesion: 0.21
Nodes (11): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd() (+3 more)

### Community 115 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "covered-alert/observe.ts"
Cohesion: 0.08
Nodes (58): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+50 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "model-routes.ts"
Cohesion: 0.17
Nodes (14): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+6 more)

### Community 122 - "owned-artifact.ts"
Cohesion: 0.15
Nodes (21): read(), acceptedCheckpointResult(), BoundedBytes, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), readOwnedSessionArtifact(), reasonOf() (+13 more)

### Community 123 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (35): acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationEvidenceDigests(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+27 more)

### Community 124 - "write-boundary.ts"
Cohesion: 0.05
Nodes (61): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+53 more)

### Community 125 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (19): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages() (+11 more)

### Community 126 - "projects.ts"
Cohesion: 0.09
Nodes (33): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, CmsSourceHandoffPolicy, LEGACY_JIRA_CONNECTION, OfficeConfigInputs (+25 more)

### Community 127 - "shared.ts"
Cohesion: 0.03
Nodes (147): draftStoppedByInvestigation(), isInvestigationClaim(), quotaEffects(), expiredRefusal(), originalQuotaReceipts(), readWriterReceipts(), requireAssignedCandidate(), pendingQuotaWriter() (+139 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (41): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+33 more)

### Community 129 - "workflow-log/assignment.ts"
Cohesion: 0.22
Nodes (12): firstDiagnosticAssignment(), current(), watchCurrentMergeActions(), workflowLogExcerpts(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt() (+4 more)

### Community 130 - "pre-tool-command-inventory.ts"
Cohesion: 0.22
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 131 - "local-config.ts"
Cohesion: 0.10
Nodes (37): assertFeaturePlanningConfig(), escaped(), IntakeBinding, projectListScope(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority (+29 more)

### Community 132 - "command"
Cohesion: 0.07
Nodes (67): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+59 more)

### Community 133 - "delivery-binding.ts"
Cohesion: 0.26
Nodes (10): approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), bindFeature(), verifyFeatureEnhance(), JiraFeaturePublisher, deliveryHints() (+2 more)

### Community 134 - "project-bindings-config.ts"
Cohesion: 0.12
Nodes (34): Azure, AzureRead, containedIn(), alreadyPromoted(), canonicalOrganization(), covers(), hasPromotionReceiptToCheck(), Promotion (+26 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 137 - "pre-tool-vendor-proof.ts"
Cohesion: 0.34
Nodes (12): bindOriginalMaintenanceWorkers(), assignment(), inOrder(), must(), nonExecutingVendorRecord(), proveOriginalVendorRejection(), recordTime(), rejectsIssuedSchema() (+4 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (42): captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), easternDate(), GitHubMaintenance, MaintenanceSchema (+34 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "azure.ts"
Cohesion: 0.15
Nodes (23): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+15 more)

### Community 142 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 143 - "run-accounting.ts"
Cohesion: 0.05
Nodes (65): BoundedRead, attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout, CodexTokens (+57 more)

### Community 144 - "it-request.ts"
Cohesion: 0.17
Nodes (33): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread(), isItHandoffReply() (+25 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 146 - "digest"
Cohesion: 0.05
Nodes (88): recoverCTOInput(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), inheritedOverrides, inspectionOverrides() (+80 more)

### Community 147 - "enrollment-gate.ts"
Cohesion: 0.20
Nodes (20): IntakeRequest, discoveryPrompt(), planPrompt(), currentApproval(), featureGate(), predecessorComplete(), planningContext(), DeliveryPreflight (+12 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 149 - "cx"
Cohesion: 0.11
Nodes (37): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+29 more)

### Community 150 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.19
Nodes (21): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), bindFailedCheck(), positive(), qualityRunId() (+13 more)

### Community 151 - "credential-spans.ts"
Cohesion: 0.11
Nodes (29): apostropheEnd(), BARE, credentialSpans(), genuineGap(), HEADER_VALUE, LABEL_BEFORE, labelBefore(), NAME (+21 more)

### Community 152 - "ref_zod"
Cohesion: 0.06
Nodes (59): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+51 more)

### Community 153 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 154 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 158 - "ref_node_url"
Cohesion: 0.13
Nodes (14): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), full(), pathsFromDiff(), selectPaths() (+6 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "brain/brain-maintenance.ts"
Cohesion: 0.15
Nodes (15): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+7 more)

### Community 161 - "request.ts"
Cohesion: 0.14
Nodes (24): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox(), renovateControl(), readBackRedo() (+16 more)

### Community 162 - "file-lesson-issue.ts"
Cohesion: 0.11
Nodes (26): GitHubOperations, discoveredAuthor(), writerRefused(), writerSuccessor(), proposalIssue(), attemptedFiling(), fileLessonIssue(), verify() (+18 more)

### Community 163 - "deliveryInputSha256"
Cohesion: 0.06
Nodes (108): reviewedImplementer(), admitTechnicalReviewPark(), assertRecoveredImplementationApproach(), quotaWriterReview(), verifyQuotaWriterReview(), byteDigest(), pathWithin(), readReviewBytes() (+100 more)

### Community 164 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 165 - "team-conversation-pump.ts"
Cohesion: 0.09
Nodes (41): assertConversationReadback(), consultDeliveryTeam(), validateDiscussionHelp(), finishLegacyItReadback(), pump(), githubPRDescription(), collectCTOFacts(), boundedIntake() (+33 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 168 - "publish-pr.ts"
Cohesion: 0.06
Nodes (57): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute (+49 more)

### Community 169 - "json-layers.ts"
Cohesion: 0.25
Nodes (7): decode(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings()

### Community 170 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 171 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 172 - "config.ts"
Cohesion: 0.12
Nodes (32): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+24 more)

### Community 173 - "bare-value.ts"
Cohesion: 0.24
Nodes (15): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+7 more)

### Community 174 - "lifecycle/contract.ts"
Cohesion: 0.29
Nodes (10): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+2 more)

### Community 175 - "scan.ts"
Cohesion: 0.07
Nodes (70): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+62 more)

### Community 176 - "postProofComment"
Cohesion: 0.53
Nodes (9): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId(), readProofComment() (+1 more)

### Community 177 - "transport.ts"
Cohesion: 0.15
Nodes (20): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+12 more)

### Community 178 - "spawn-command.ts"
Cohesion: 0.11
Nodes (24): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+16 more)

### Community 179 - "harnessDelivers"
Cohesion: 0.13
Nodes (30): verifySuccessorTag(), verifyNpmPublication(), admitPublisherRecovery(), recoverSuccessorPublication(), verifiedSuccessorForCloseout(), verifyEvidence(), assertDeliveryMayMutate(), harnessDelivers() (+22 more)

### Community 180 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (77): planningRejection(), ActionFact, actionFacts(), ActionStores, currentContract(), Finding, finding(), readback (+69 more)

### Community 181 - "daily-cto.ts"
Cohesion: 0.09
Nodes (23): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), DailyResultSchema (+15 more)

### Community 182 - "session-inventory-worker.ts"
Cohesion: 0.29
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 183 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (41): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+33 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "authorization.ts"
Cohesion: 0.07
Nodes (82): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+74 more)

### Community 187 - "session-coverage.ts"
Cohesion: 0.43
Nodes (7): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "cms-handoff/ledger.ts"
Cohesion: 0.09
Nodes (38): cmsHandoffCommand(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant (+30 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 192 - "engine.ts"
Cohesion: 0.06
Nodes (23): noQuotaHold, ResumeProject, AzureMonitor, enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+15 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.08
Nodes (21): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+13 more)

### Community 195 - "index.ts"
Cohesion: 0.05
Nodes (57): assertQuestionVisibility(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+49 more)

### Community 196 - "SessionBridge"
Cohesion: 0.16
Nodes (9): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, SessionBridge (+1 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 199 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 200 - "intent.ts"
Cohesion: 0.13
Nodes (24): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+16 more)

### Community 202 - "scan"
Cohesion: 0.33
Nodes (10): alternatingIndex(), cursor(), walk(), delivery(), isRow(), maintenance(), prInventory(), recent() (+2 more)

### Community 204 - "merge-reads.cjs"
Cohesion: 0.50
Nodes (3): { execFileSync }, mergeGh(), repositoryRead()

### Community 206 - ".transaction"
Cohesion: 0.11
Nodes (19): rejectStalePromotions(), retirePreparedParkWrites(), reconcilePublication(), reserveIdentity(), failure(), queueGoalEvidenceRequest(), sanitize(), EffectReadback (+11 more)

### Community 207 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 218 - "checkout-status.ts"
Cohesion: 0.20
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+2 more)

### Community 219 - "observe-metadata-patch.ts"
Cohesion: 0.18
Nodes (19): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+11 more)

### Community 224 - "hours-history.ts"
Cohesion: 0.17
Nodes (23): operatorRollbackCredential(), changeDigest(), withWriteCredential(), ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt (+15 more)

### Community 225 - "current-checks-failed.ts"
Cohesion: 0.26
Nodes (10): actionsRunId(), CheckJobAgreement, positive(), STATE, UNFINISHED, commitStatusFailed(), completedCheckFailed(), safeName() (+2 more)

### Community 228 - "ref_node_path"
Cohesion: 0.03
Nodes (225): ctoInputIdentityMatches(), ctoInputRecovered(), candidateWorkspaceEnvironment(), Fetch, NpmPublication, statementSchema, closeoutReceipt(), assertCoreCloseoutCoverage() (+217 more)

### Community 240 - "controller-runtime.ts"
Cohesion: 0.16
Nodes (15): project, [projectId, jobId, ...extra], projectData(), StoreDatabase, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine (+7 more)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `scheduled-work.ts`, `holdReason`, `bot-redo/reconcile.ts`, `hasUncertainEffects`, `assignment-poll.ts`, `blocker-followups.ts`, `run-retrospective.ts`, `weekly-rollup.ts`, `park-writes.ts`, `own-work.ts`, `knowledge.ts`, `EffectIntent`, `decide-review.ts`, `jira-azure/issue-publication.ts`, `retrospective-subject.ts`, `coordination.ts`, `link-draft-issue.ts`, `reconcileGitHubWrite`, `notifications.ts`, `jiraBinding`, `github-delivery.ts`, `redactEvidence`, `knowledge/routes.ts`, `judge-resumes.ts`, `cost-ledger.ts`, `resume-arrivals.ts`, `admit-improvement.ts`, `offices.ts`, `restart-writer.ts`, `agents.ts`, `ref_node_sqlite`, `OfficeProject`, `Ticket`, `MaintenanceRun`, `control-store.ts`, `indeterminate`, `Offices`, `github-context.ts`, `stopped-record.ts`, `it-specialist.ts`, `StageResult`, `features/commands.ts`, `refresh-evidence.ts`, `failed-native-archive.ts`, `github-readiness.ts`, `routing.ts`, `conversations/conversations.ts`, `retired-completion.ts`, `project-graphql.ts`, `vendor-issue.ts`, `.emit`, `goal-reviews.ts`, `ServiceHealthPanel.tsx`, `process.ts`, `unpublished-candidate.ts`, `scoped-reads.ts`, `pre-tool-vendor-readback.ts`, `.getEffect`, `run.ts`, `scheduled-lesson-coverage.ts`, `route-activation.ts`, `GitHubDelivery`, `delivery-retry.ts`, `original-git.ts`, `owner-merged-stopped.ts`, `bot-redo/ledger.ts`, `trial-pr-edit.ts`, `poll-timings.ts`, `time-readback.ts`, `scheduled-captures.ts`, `accessibility-sources.ts`, `github-workflows.ts`, `time-scope.ts`, `inspect.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `.activeClaims`, `observe-github-merges.ts`, `jira-time.ts`, `covered-alert/observe.ts`, `session-bridge.ts`, `owned-artifact.ts`, `investigations/ledger.ts`, `write-boundary.ts`, `sign-in-unpark.ts`, `workflow-log/assignment.ts`, `command`, `delivery-binding.ts`, `project-bindings-config.ts`, `pre-tool-vendor-proof.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `azure.ts`, `run-accounting.ts`, `it-request.ts`, `digest`, `enrollment-gate.ts`, `readiness/failed-check-diagnosis.ts`, `ref_zod`, `request.ts`, `file-lesson-issue.ts`, `deliveryInputSha256`, `Execute`, `team-conversation-pump.ts`, `record-push.ts`, `publish-pr.ts`, `config.ts`, `harnessDelivers`, `incidents/routes.ts`, `authorization.ts`, `cms-handoff/ledger.ts`, `engine.ts`, `scheduler.ts`, `index.ts`, `SessionBridge`, `intent.ts`, `ProjectProgress`, `.transaction`, `observe-metadata-patch.ts`, `hours-history.ts`, `ref_node_path`, `controller-runtime.ts`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05995975855130785 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `scheduled-work.ts`, `audit.ts`, `holdReason`, `workflow-log/assignment.ts`, `hasUncertainEffects`, `maintenance/maintenance.ts`, `park-writes.ts`, `EffectIntent`, `github-delivery.ts`, `deliveryInputSha256`, `offices.ts`, `agents.ts`, `ref_node_sqlite`, `publish-pr.ts`, `record-push.ts`, `MaintenanceRun`, `github-context.ts`, `harnessDelivers`, `StageResult`, `authorization.ts`, `github-readiness.ts`, `release-marker-policy.ts`, `cms-handoff/ledger.ts`, `failed-native-archive.ts`, `project-graphql.ts`, `wiki-check.ts`, `intent.ts`, `pre-tool-vendor-readback.ts`, `.getEffect`, `GitHubDelivery`, `delivery-retry.ts`, `bot-redo/ledger.ts`, `trial-pr-edit.ts`, `observe-metadata-patch.ts`, `accessibility-sources.ts`, `ref_node_path`, `marker-correction.ts`, `.activeClaims`, `covered-alert/observe.ts`, `shared.ts`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.11054421768707483 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `scheduled-work.ts`, `workflow-log/assignment.ts`, `holdReason`, `officeTime`, `bot-redo/reconcile.ts`, `hasUncertainEffects`, `delivery-binding.ts`, `run-retrospective.ts`, `park-writes.ts`, `EffectIntent`, `digest`, `enrollment-gate.ts`, `retrospective-subject.ts`, `decide-review.ts`, `coordination.ts`, `link-draft-issue.ts`, `reconcileGitHubWrite`, `readiness/failed-check-diagnosis.ts`, `notifications.ts`, `github-delivery.ts`, `request.ts`, `resume-arrivals.ts`, `deliveryInputSha256`, `restart-writer.ts`, `team-conversation-pump.ts`, `ref_node_sqlite`, `publish-pr.ts`, `record-push.ts`, `github-proof.ts`, `scan.ts`, `github-context.ts`, `harnessDelivers`, `incidents/routes.ts`, `stopped-record.ts`, `StageResult`, `it-specialist.ts`, `authorization.ts`, `github-readiness.ts`, `routing.ts`, `project-graphql.ts`, `scheduler.ts`, `unpublished-candidate.ts`, `ProjectProgress`, `.getEffect`, `outbox.ts`, `GitHubDelivery`, `delivery-retry.ts`, `original-git.ts`, `owner-merged-stopped.ts`, `bot-redo/ledger.ts`, `ref_node_path`, `inspect.ts`, `marker-correction.ts`, `observe-github-merges.ts`, `call-scope.ts`, `recovery-read-scope.ts`, `covered-alert/observe.ts`, `sign-in-unpark.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.06310958118187034 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06245143745143745 - nodes in this community are weakly interconnected._