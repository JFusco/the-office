# Graph Report - the-office  (2026-12-19)

## Corpus Check
- 1973 files · ~894,290 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10890 nodes · 51462 edges · 212 communities (202 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1506 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `efa65fd5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- PeoplePanel.tsx
- Execute
- office-time.ts
- request.ts
- digest
- ref_node_util
- repair.ts
- index.tsx
- run-retrospective.ts
- weekly-rollup.ts
- knowledge.ts
- MapView.tsx
- read-only-stop.ts
- App.tsx
- Library.tsx
- cto-collector.ts
- work.ts
- decide-review.ts
- vendor-issue.ts
- retrospective-subject.ts
- office-authors.ts
- blocker-followups.ts
- index.ts
- GitHubDelivery
- http/commands.ts
- Ticket
- TicketJob
- engine.ts
- lesson-selection.ts
- judge-resumes.ts
- holdReason
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- admit-improvement.ts
- checkedProjectKey
- artifact
- agents.ts
- ref_node_sqlite
- controller-runtime.ts
- ticket-stage-runner.ts
- jira-azure/issue-publication.ts
- state-parts.ts
- coordination.ts
- sync-incidents.ts
- Conversation.tsx
- close-office-improvement.ts
- deploy-command.ts
- offices.ts
- OfficeSnapshot
- stopped-record.ts
- dependencies.ts
- Outbox.tsx
- write-boundary.ts
- pr-observation-graphql.ts
- features/commands.ts
- covered-alert/observe.ts
- failed-native-archive.ts
- worker-completion.ts
- authorization.ts
- github-readiness.ts
- process.ts
- link-draft-issue.ts
- assertDeliveryMayMutate
- trial-pr-edit.ts
- .getEffect
- OfficeScene.tsx
- .transaction
- diagnostic-snapshot.ts
- features/workflow.ts
- waiting-report.ts
- enrollment-gate.ts
- hours-history.ts
- CommandFailure
- security.ts
- jira-stage.ts
- pre-tool-vendor-proof.ts
- activeEffectId
- observe-prs.ts
- indeterminate
- assignment-prompt.ts
- assignment-poll.ts
- sign-in-unpark.ts
- control-store.ts
- delivery-retry.ts
- original-git.ts
- accept-retrospective.ts
- source-scan-archive.ts
- SectionTitle
- marker-correction.ts
- incidents.ts
- initiative/commands.ts
- ref_node_crypto
- service-health.ts
- accessibility-sources.ts
- features.ts
- Coordinator
- .emit
- run-accounting.ts
- recorded-gh-command.ts
- queue-repairs.ts
- pr-observation-graphql.ts
- saved-prerequisite-handoff.ts
- readBoundedBytesNoFollowSync
- completedExecution
- observe-github-merges.ts
- metered-runner.ts
- repoRoot
- jira-time.ts
- common.cjs
- routing.cjs
- snapshot-stores.ts
- RecoveryReadEvidence
- excerpts.ts
- coordination-pump.ts
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- owned-artifact.ts
- investigations/ledger.ts
- publish-refresh.cjs
- resume-control.ts
- provider-observation.ts
- .activeClaims
- audit.ts
- github-proof.ts
- dependabot-tracker-timeline.ts
- projects.ts
- deployed-fixes.ts
- display-check.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- OfficeProject
- ownedPath
- telemetry/report.ts
- it-request.ts
- readiness/failed-check-diagnosis.ts
- currentAssignment
- assign-unowned-issue.ts
- preferences-store.ts
- TimeBook.tsx
- ticket-evidence.ts
- recovery-read-scope.ts
- cms-handoff/capture.ts
- shared.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- observe-metadata-patch.ts
- unit-test-scope.mjs
- claude-session-inventory.ts
- scan.ts
- history-budget.ts
- pr-conversation-comment.ts
- worker-runtime.ts
- windowFor
- goals.ts
- reconcile-merges.cjs
- writer-admission.ts
- history-archive.ts
- poll-timings.ts
- cms-source-coverage.ts
- on-merge-sync.cjs
- record-push.ts
- projectPolicy
- evidence-digest.ts
- saved-completion.ts
- accept-stage-result.ts
- goal-reviews.ts
- continue-access-only-plan.ts
- server/cli.ts
- incidents/routes.ts
- ControlStore
- publisher-target.ts
- deploy-plan.ts
- QuotaGovernor
- validate_pr_body.cjs
- Role
- github-backlog.ts
- release-marker-policy.ts
- detail-html.cjs
- compare-handoffs.ts
- redactEvidence
- serve-graph.cjs
- scheduler.ts
- DeploymentFence
- validate_wiki_pr_body.cjs
- github-check-selection.ts
- ref_node_path
- restoreInPlace
- push-credentials.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- implementation-recovery.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- spawn-command.ts
- ref_zod
- session-inventory-worker.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 770 edges
2. `TicketJob` - 460 edges
3. `digest()` - 396 edges
4. `GitHubDelivery` - 247 edges
5. `command()` - 213 edges
6. `holdReason()` - 197 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 165 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 156 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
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
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (212 total, 10 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (44): readOnlyHistory(), vendorReadbackConversationHistory(), readBackSavedDraftUpdates(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership(), metadataRequestResolved() (+36 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.12
Nodes (34): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+26 more)

### Community 2 - "Execute"
Cohesion: 0.07
Nodes (72): Execute, readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue() (+64 more)

### Community 3 - "office-time.ts"
Cohesion: 0.08
Nodes (63): clockOptions, day, Instant, milliseconds, minutes, officeDate(), seconds, deskBlockerSummary() (+55 more)

### Community 4 - "request.ts"
Cohesion: 0.11
Nodes (48): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), assertAutomationEffects(), guardBoardMerge(), rebaseComment(), belongsTo() (+40 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (170): retryRead(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt() (+162 more)

### Community 6 - "ref_node_util"
Cohesion: 0.05
Nodes (69): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+61 more)

### Community 7 - "repair.ts"
Cohesion: 0.07
Nodes (69): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+61 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (88): lessonDecisionState(), OutboxLessonDecision(), authors, FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery() (+80 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (118): bindLegacyRetries(), LEGACY_LIMIT, reportTicket(), BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), Origin (+110 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (34): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating() (+26 more)

### Community 11 - "knowledge.ts"
Cohesion: 0.06
Nodes (49): learningMetrics(), learningSignals(), LessonBrainAudit, LessonBrainOverlap, LessonSelection, AssignmentLookups, assignmentLookups, Binding (+41 more)

### Community 12 - "MapView.tsx"
Cohesion: 0.05
Nodes (63): KnowledgeEdge, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+55 more)

### Community 13 - "read-only-stop.ts"
Cohesion: 0.04
Nodes (83): nextAttemptAt(), classifyStop(), intakeEnumeration(), intakeMembership(), parksInJira(), jiraIntakePrompt(), jiraReadbackPrompt(), jiraReconcilePrompt() (+75 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (69): trialTargets, outboxSummary(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context (+61 more)

### Community 15 - "Library.tsx"
Cohesion: 0.09
Nodes (36): KnowledgeActivity, MarkdownBody, Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup(), BrainWorkspace(), DocumentMetadata (+28 more)

### Community 16 - "cto-collector.ts"
Cohesion: 0.26
Nodes (14): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+6 more)

### Community 17 - "work.ts"
Cohesion: 0.10
Nodes (25): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+17 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (85): officeTime(), WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction(), savedAction() (+77 more)

### Community 19 - "vendor-issue.ts"
Cohesion: 0.05
Nodes (57): assertEnrollable(), GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+49 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.06
Nodes (63): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits() (+55 more)

### Community 21 - "office-authors.ts"
Cohesion: 0.07
Nodes (66): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+58 more)

### Community 22 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (49): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+41 more)

### Community 23 - "index.ts"
Cohesion: 0.06
Nodes (57): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+49 more)

### Community 24 - "GitHubDelivery"
Cohesion: 0.07
Nodes (79): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), AlertContext, deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards() (+71 more)

### Community 25 - "http/commands.ts"
Cohesion: 0.08
Nodes (40): configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), requeueWaitedImplement(), laneRefusal, commit, enqueueCaseReadback() (+32 more)

### Community 26 - "Ticket"
Cohesion: 0.09
Nodes (34): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+26 more)

### Community 27 - "TicketJob"
Cohesion: 0.04
Nodes (96): BasePreflightBoardRetry, exhaustBasePreflight(), assertNoModelFallback(), endDeliveryQuota(), scratchInstructions(), removeAdoptedClone(), metadataCarriedAdvisoryIds(), ownedBefore() (+88 more)

### Community 28 - "engine.ts"
Cohesion: 0.04
Nodes (44): withGitHubSource(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE (+36 more)

### Community 29 - "lesson-selection.ts"
Cohesion: 0.06
Nodes (67): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+59 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (51): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent(), IncidentLedger (+43 more)

### Community 31 - "holdReason"
Cohesion: 0.09
Nodes (53): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+45 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (60): INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner(), approvedReview() (+52 more)

### Community 33 - "deploy.ts"
Cohesion: 0.10
Nodes (59): fenceTokenDigest(), controllerStartFailure(), abandon(), advance(), deploy(), exclusively(), unfinishedDeployments(), DeployOutcome (+51 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (60): canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+52 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (76): discoveredAuthor(), writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible() (+68 more)

### Community 36 - "checkedProjectKey"
Cohesion: 0.05
Nodes (85): DeclaredReviewInput, writerHandoffSchema, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), coverageGuidance() (+77 more)

### Community 37 - "artifact"
Cohesion: 0.11
Nodes (53): continuationNativeReview(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft(), routeReadyPostConflictPublication() (+45 more)

### Community 38 - "agents.ts"
Cohesion: 0.03
Nodes (109): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+101 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (64): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+56 more)

### Community 40 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (30): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+22 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (87): CheckoutMismatch, namedRepairIds(), afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute() (+79 more)

### Community 42 - "jira-azure/issue-publication.ts"
Cohesion: 0.11
Nodes (15): JiraFeaturePublisher, IntakeBinding, intakeJql(), intakeLocation(), Assignment, contentSchema(), coverageFields, coverageNode (+7 more)

### Community 43 - "state-parts.ts"
Cohesion: 0.09
Nodes (26): snapshot(), snapshotText(), redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries() (+18 more)

### Community 44 - "coordination.ts"
Cohesion: 0.08
Nodes (32): completeNativeCheckpoint(), reconcileNativeDelivery(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+24 more)

### Community 45 - "sync-incidents.ts"
Cohesion: 0.09
Nodes (49): attributedRecords(), foldsItsRun(), groupCandidates(), DISPLAY_INPUT, displayBinding(), displayFailure(), displaySpec(), knownDisplay() (+41 more)

### Community 46 - "Conversation.tsx"
Cohesion: 0.09
Nodes (37): ChatMarkdown(), Conversation(), send(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown (+29 more)

### Community 47 - "close-office-improvement.ts"
Cohesion: 0.19
Nodes (17): displayDescendant(), inHistoryOf(), DISPLAY_PROBE, onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub() (+9 more)

### Community 48 - "deploy-command.ts"
Cohesion: 0.16
Nodes (22): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerOf(), deployCommand() (+14 more)

### Community 49 - "offices.ts"
Cohesion: 0.07
Nodes (18): reconcileConversation(), QuestionNotifications, GitHubCalls, connectInitiative(), CommittedBrain, leadershipContext(), hasUnsavedOfficeMirror(), knowledgeEntries() (+10 more)

### Community 50 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (95): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction() (+87 more)

### Community 51 - "stopped-record.ts"
Cohesion: 0.07
Nodes (62): deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+54 more)

### Community 52 - "dependencies.ts"
Cohesion: 0.09
Nodes (42): replacedReadback(), coveredAuthority(), compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, PrerequisitesSchema, validatePrerequisites() (+34 more)

### Community 53 - "Outbox.tsx"
Cohesion: 0.08
Nodes (38): checkpointWorkHistory(), isLessonDecision(), outboxStop(), groups, Outbox(), ctoInputFailure(), OutboxCTOInput(), recover() (+30 more)

### Community 54 - "write-boundary.ts"
Cohesion: 0.05
Nodes (51): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+43 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "features/commands.ts"
Cohesion: 0.13
Nodes (45): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), captureRequest(), automaticIntakeWait(), planningContext(), confirmBrief() (+37 more)

### Community 57 - "covered-alert/observe.ts"
Cohesion: 0.20
Nodes (24): coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), landedFix(), observeCoveredAlert(), observeOriginal(), assertOriginalClaims(), originalClaimEvidence() (+16 more)

### Community 58 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (42): project, [projectId, jobId, ...extra], coveredMaintenanceStop(), dailyCheckpointRoute(), Project, projectById(), checkFailedNative(), completedClaim() (+34 more)

### Community 59 - "worker-completion.ts"
Cohesion: 0.08
Nodes (34): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+26 more)

### Community 60 - "authorization.ts"
Cohesion: 0.16
Nodes (28): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), assertCandidateScope(), assertEmployeeBase() (+20 more)

### Community 61 - "github-readiness.ts"
Cohesion: 0.17
Nodes (25): MISSING_NATIVE_LINK, approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge() (+17 more)

### Community 62 - "process.ts"
Cohesion: 0.04
Nodes (66): [id, job, ...extra], project, assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+58 more)

### Community 63 - "link-draft-issue.ts"
Cohesion: 0.07
Nodes (54): pendingQuotaBaseRecovery(), activeRetry(), Execute, installDependencies(), major(), AttestedCloseoutWait, harnessCloseout(), PASSING (+46 more)

### Community 64 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (81): assertDeliveryMayMutate(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), decisionMarker(), activeMetadataPark() (+73 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.06
Nodes (90): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+82 more)

### Community 66 - ".getEffect"
Cohesion: 0.06
Nodes (84): settleNotLanded(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation() (+76 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (65): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+57 more)

### Community 68 - ".transaction"
Cohesion: 0.11
Nodes (28): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+20 more)

### Community 69 - "diagnostic-snapshot.ts"
Cohesion: 0.23
Nodes (12): historicalSlackDisplay, assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), itAgent(), itDiagnostics() (+4 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.08
Nodes (54): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+46 more)

### Community 71 - "waiting-report.ts"
Cohesion: 0.38
Nodes (4): reviewWeekday(), SeenReports, WAITING, waitingReport()

### Community 72 - "enrollment-gate.ts"
Cohesion: 0.29
Nodes (17): currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+9 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.17
Nodes (22): changeDigest(), withWriteCredential(), Finding, spentHours(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt (+14 more)

### Community 74 - "CommandFailure"
Cohesion: 0.09
Nodes (35): withHarnessWork(), validModelSetting(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, CommandFailure (+27 more)

### Community 75 - "security.ts"
Cohesion: 0.04
Nodes (88): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+80 more)

### Community 76 - "jira-stage.ts"
Cohesion: 0.06
Nodes (56): implementationWorkerContext(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, latestQA(), notPassedInLatestQA() (+48 more)

### Community 77 - "pre-tool-vendor-proof.ts"
Cohesion: 0.11
Nodes (33): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+25 more)

### Community 78 - "activeEffectId"
Cohesion: 0.03
Nodes (196): resumeBasePreflightBoard(), unreplayableQuotaWriter(), recheckBasePreflight(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove() (+188 more)

### Community 79 - "observe-prs.ts"
Cohesion: 0.13
Nodes (28): botAccount(), readBotClosure(), retirable(), retire(), retireBotClosedPRs(), resumeProviderReviews(), observe(), checksReadAgain() (+20 more)

### Community 80 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 81 - "assignment-prompt.ts"
Cohesion: 0.11
Nodes (23): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+15 more)

### Community 82 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (46): cleanupDeliveryScratch(), cleanupDue(), retryCandidateCleanup(), BACKLOG_PROMOTION, rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED (+38 more)

### Community 83 - "sign-in-unpark.ts"
Cohesion: 0.16
Nodes (21): returnSelection(), assertCurrent(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+13 more)

### Community 84 - "control-store.ts"
Cohesion: 0.23
Nodes (7): Briefing, saveReviewBriefing(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache()

### Community 85 - "delivery-retry.ts"
Cohesion: 0.13
Nodes (43): decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+35 more)

### Community 86 - "original-git.ts"
Cohesion: 0.17
Nodes (29): fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, publicationRefs(), pullRequestObservation(), hasCommit(), isSha() (+21 more)

### Community 87 - "accept-retrospective.ts"
Cohesion: 0.13
Nodes (23): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+15 more)

### Community 88 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+11 more)

### Community 89 - "SectionTitle"
Cohesion: 0.07
Nodes (76): FeatureDocuments(), FeatureList(), FeatureOverview(), FeatureWorkspace(), FeatureWorkspaceProps, phases, reportHistory(), ServiceHealthPanel() (+68 more)

### Community 90 - "marker-correction.ts"
Cohesion: 0.07
Nodes (59): Classification, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+51 more)

### Community 91 - "incidents.ts"
Cohesion: 0.16
Nodes (22): ObservedIncident, ObservedSubject, combine(), Contributions, NOTHING, ordered(), rank(), Reported (+14 more)

### Community 92 - "initiative/commands.ts"
Cohesion: 0.21
Nodes (21): changeTeam(), id, patch, revision, text, contradictedAssignments(), experiencePreview(), recall() (+13 more)

### Community 93 - "ref_node_crypto"
Cohesion: 0.11
Nodes (56): automaticPickupStatus(), packedConsumerPnpmRepair(), sha256(), createFeature(), assertFeatureGate(), bindFeature(), enrolled(), assessmentSignal() (+48 more)

### Community 94 - "service-health.ts"
Cohesion: 0.10
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+15 more)

### Community 95 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (81): original(), BaselineClaim, actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields (+73 more)

### Community 96 - "features.ts"
Cohesion: 0.09
Nodes (38): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+30 more)

### Community 98 - ".emit"
Cohesion: 0.05
Nodes (86): Attempt, bindGitHubQA(), comparable(), recordRunEvidence(), CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork() (+78 more)

### Community 99 - "run-accounting.ts"
Cohesion: 0.05
Nodes (72): BoundedRead, attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout, CodexTokens (+64 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "queue-repairs.ts"
Cohesion: 0.11
Nodes (31): CARD_ADD_RETRY_MS, cardAdd(), finishedOwner(), lastRead, settleCardAdds(), officeMergeProvenance(), reconcileMergeScannerRetry(), Retry (+23 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.06
Nodes (61): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+53 more)

### Community 103 - "saved-prerequisite-handoff.ts"
Cohesion: 0.20
Nodes (18): checkAdoption(), continuationWorktree(), dependencyVersion(), handoffSavedPrerequisites(), hasSavedPrerequisiteResult(), Ownership, qualified(), readDependencies() (+10 more)

### Community 104 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (41): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile() (+33 more)

### Community 105 - "completedExecution"
Cohesion: 0.08
Nodes (49): verifyOriginalLead(), completedPreparation(), allowed, assertContinuationWorker(), continuationReviewArtifacts(), continuationWorkerProof(), negativeWorker(), reconcileContinuationReview() (+41 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.11
Nodes (25): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+17 more)

### Community 107 - "metered-runner.ts"
Cohesion: 0.04
Nodes (74): PIN_COURIER_PR_QUERY, boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows() (+66 more)

### Community 108 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.07
Nodes (48): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+40 more)

### Community 110 - "common.cjs"
Cohesion: 0.16
Nodes (24): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+16 more)

### Community 111 - "routing.cjs"
Cohesion: 0.11
Nodes (31): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+23 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 114 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 115 - "coordination-pump.ts"
Cohesion: 0.06
Nodes (51): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+43 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.09
Nodes (45): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+37 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.16
Nodes (12): evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), DailyResultSchema, FreshDailyResultSchema, GoalEvidenceRequestSchema, DailyCTOBriefing (+4 more)

### Community 122 - "owned-artifact.ts"
Cohesion: 0.26
Nodes (12): BoundedBytes, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), contractCli(), Category, enabled() (+4 more)

### Community 123 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (62): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationEvidence(), investigationEvidenceDigests() (+54 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (26): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), changedPaths(), { execFileSync } (+18 more)

### Community 125 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 126 - "provider-observation.ts"
Cohesion: 0.14
Nodes (25): correlatedBuild(), observeWikiRepair(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+17 more)

### Community 127 - ".activeClaims"
Cohesion: 0.15
Nodes (22): OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate() (+14 more)

### Community 128 - "audit.ts"
Cohesion: 0.07
Nodes (56): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+48 more)

### Community 129 - "github-proof.ts"
Cohesion: 0.19
Nodes (11): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), positive (+3 more)

### Community 130 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+2 more)

### Community 131 - "projects.ts"
Cohesion: 0.07
Nodes (55): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), projectListScope() (+47 more)

### Community 132 - "deployed-fixes.ts"
Cohesion: 0.17
Nodes (25): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+17 more)

### Community 133 - "display-check.ts"
Cohesion: 0.06
Nodes (43): ActionFact, ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+35 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.09
Nodes (44): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+36 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (35): ApproachSchema, maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), easternDate() (+27 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.13
Nodes (25): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+17 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "OfficeProject"
Cohesion: 0.10
Nodes (35): IntakeView, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+27 more)

### Community 142 - "ownedPath"
Cohesion: 0.15
Nodes (28): privatePath(), inventory(), readArtifact(), requireProof(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration() (+20 more)

### Community 143 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 144 - "it-request.ts"
Cohesion: 0.13
Nodes (40): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), decisionHistory(), existingItHandoff(), queueItHandoff(), recoverItHandoff() (+32 more)

### Community 145 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (34): observeFailedMergeChecks(), safeName(), selectedFailureSummary(), describe(), diagnoseFailedCheck(), read(), Result, sameExecution() (+26 more)

### Community 146 - "currentAssignment"
Cohesion: 0.03
Nodes (153): readBoundRecovery(), readBoundResult(), inspect(), readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR() (+145 more)

### Community 147 - "assign-unowned-issue.ts"
Cohesion: 0.12
Nodes (28): disqualifiedPlacements, initialBacklogStatus(), boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons (+20 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 149 - "TimeBook.tsx"
Cohesion: 0.10
Nodes (34): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+26 more)

### Community 150 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (31): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+23 more)

### Community 151 - "recovery-read-scope.ts"
Cohesion: 0.08
Nodes (50): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), Ownership, ownershipContext, refreshDeliveryOwnership() (+42 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 153 - "shared.ts"
Cohesion: 0.02
Nodes (133): ConversationRetry, isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), initialManualStart(), recordCandidateCleanup() (+125 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "observe-metadata-patch.ts"
Cohesion: 0.19
Nodes (19): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+11 more)

### Community 158 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 161 - "history-budget.ts"
Cohesion: 0.10
Nodes (19): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+11 more)

### Community 162 - "pr-conversation-comment.ts"
Cohesion: 0.31
Nodes (9): REBASE, rebaseArgs(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment() (+1 more)

### Community 163 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (41): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), dispatchExposure(), prepareExposure(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES (+33 more)

### Community 164 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 165 - "goals.ts"
Cohesion: 0.39
Nodes (5): GoalInput, saveGoal(), queueGoalNotice(), resolveProjectLabel(), ProjectGoal

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "writer-admission.ts"
Cohesion: 0.21
Nodes (23): ATTEMPT_DELAYS_MS, implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState() (+15 more)

### Community 168 - "history-archive.ts"
Cohesion: 0.35
Nodes (8): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS, ITReport

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "cms-source-coverage.ts"
Cohesion: 0.20
Nodes (14): CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance() (+6 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (32): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+24 more)

### Community 172 - "record-push.ts"
Cohesion: 0.13
Nodes (18): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+10 more)

### Community 173 - "projectPolicy"
Cohesion: 0.07
Nodes (48): publisherReviewEvidence(), ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait() (+40 more)

### Community 174 - "evidence-digest.ts"
Cohesion: 0.40
Nodes (8): ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), requirementDrift(), RequirementPostimage

### Community 175 - "saved-completion.ts"
Cohesion: 0.39
Nodes (7): savedStageCompletion(), assertCodexFormats(), assertStrictOutputSchema(), assertWorkerSchema(), completedOutput(), completedOutputWithProof(), TIMED_OUT_WRITER

### Community 176 - "accept-stage-result.ts"
Cohesion: 0.03
Nodes (193): currentBoundWorker(), recoverCompletedQuota(), reviewedImplementer(), findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore() (+185 more)

### Community 177 - "goal-reviews.ts"
Cohesion: 0.20
Nodes (16): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+8 more)

### Community 178 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 180 - "incidents/routes.ts"
Cohesion: 0.09
Nodes (41): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+33 more)

### Community 181 - "ControlStore"
Cohesion: 0.20
Nodes (4): DailyCTO, EvidenceRequestConflict, ControlStore, DailyCTOReport

### Community 182 - "publisher-target.ts"
Cohesion: 0.48
Nodes (6): oid(), publisherBase(), publisherTarget(), PublisherTargetNotClean, requireClean(), Target

### Community 183 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (37): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+29 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "Role"
Cohesion: 0.11
Nodes (40): directions, meetingBrief(), acceptTurn(), Answer, assessor(), contribution, contributionFor(), finish() (+32 more)

### Community 187 - "github-backlog.ts"
Cohesion: 0.60
Nodes (5): afterProviderCutoff(), backlogIdentity(), currentBacklogArrival(), observeBacklog(), TriageSettings

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 192 - "redactEvidence"
Cohesion: 0.08
Nodes (40): sourceVersions(), dismissalLapse(), invalidateDismissals(), clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES (+32 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.14
Nodes (14): Clock, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+6 more)

### Community 195 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 199 - "github-check-selection.ts"
Cohesion: 0.12
Nodes (35): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+27 more)

### Community 200 - "ref_node_path"
Cohesion: 0.05
Nodes (46): file, folder, logs, root, qualify(), Fetch, NpmPublication, statementSchema (+38 more)

### Community 201 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 202 - "push-credentials.ts"
Cohesion: 0.33
Nodes (10): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+2 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "implementation-recovery.ts"
Cohesion: 0.07
Nodes (50): continuationScope(), continuationGuard(), Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact() (+42 more)

### Community 219 - "spawn-command.ts"
Cohesion: 0.11
Nodes (26): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), inactivityWatch(), Errno, errno(), GroupInventory, GroupProbe (+18 more)

### Community 220 - "ref_zod"
Cohesion: 0.10
Nodes (16): Body, DeploymentFenceState, Commit, DEPLOY_STEPS, DeployFacts, DeployStatus, Digest, RollbackFacts (+8 more)

### Community 221 - "session-inventory-worker.ts"
Cohesion: 0.32
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `scheduled-work.ts`, `Execute`, `request.ts`, `digest`, `ref_node_util`, `run-retrospective.ts`, `weekly-rollup.ts`, `knowledge.ts`, `read-only-stop.ts`, `vendor-issue.ts`, `retrospective-subject.ts`, `office-authors.ts`, `blocker-followups.ts`, `index.ts`, `GitHubDelivery`, `http/commands.ts`, `Ticket`, `TicketJob`, `engine.ts`, `lesson-selection.ts`, `judge-resumes.ts`, `holdReason`, `resume-arrivals.ts`, `admit-improvement.ts`, `checkedProjectKey`, `artifact`, `agents.ts`, `ref_node_sqlite`, `controller-runtime.ts`, `ticket-stage-runner.ts`, `jira-azure/issue-publication.ts`, `state-parts.ts`, `coordination.ts`, `close-office-improvement.ts`, `offices.ts`, `OfficeSnapshot`, `stopped-record.ts`, `dependencies.ts`, `write-boundary.ts`, `features/commands.ts`, `covered-alert/observe.ts`, `failed-native-archive.ts`, `worker-completion.ts`, `authorization.ts`, `github-readiness.ts`, `process.ts`, `link-draft-issue.ts`, `assertDeliveryMayMutate`, `trial-pr-edit.ts`, `.getEffect`, `.transaction`, `diagnostic-snapshot.ts`, `features/workflow.ts`, `enrollment-gate.ts`, `hours-history.ts`, `CommandFailure`, `jira-stage.ts`, `pre-tool-vendor-proof.ts`, `activeEffectId`, `indeterminate`, `assignment-prompt.ts`, `assignment-poll.ts`, `sign-in-unpark.ts`, `control-store.ts`, `delivery-retry.ts`, `original-git.ts`, `accept-retrospective.ts`, `marker-correction.ts`, `initiative/commands.ts`, `ref_node_crypto`, `accessibility-sources.ts`, `features.ts`, `.emit`, `run-accounting.ts`, `queue-repairs.ts`, `pr-observation-graphql.ts`, `saved-prerequisite-handoff.ts`, `readBoundedBytesNoFollowSync`, `completedExecution`, `observe-github-merges.ts`, `metered-runner.ts`, `jira-time.ts`, `coordination-pump.ts`, `HistoryRefusal`, `session-bridge.ts`, `owned-artifact.ts`, `investigations/ledger.ts`, `resume-control.ts`, `provider-observation.ts`, `.activeClaims`, `audit.ts`, `dependabot-tracker-timeline.ts`, `display-check.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `OfficeProject`, `ownedPath`, `it-request.ts`, `readiness/failed-check-diagnosis.ts`, `currentAssignment`, `assign-unowned-issue.ts`, `ticket-evidence.ts`, `cms-handoff/capture.ts`, `observe-metadata-patch.ts`, `history-budget.ts`, `pr-conversation-comment.ts`, `worker-runtime.ts`, `goals.ts`, `writer-admission.ts`, `poll-timings.ts`, `record-push.ts`, `projectPolicy`, `saved-completion.ts`, `accept-stage-result.ts`, `goal-reviews.ts`, `continue-access-only-plan.ts`, `incidents/routes.ts`, `Role`, `github-backlog.ts`, `redactEvidence`, `scheduler.ts`, `ref_node_path`, `push-credentials.ts`, `implementation-recovery.ts`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08490566037735849 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `audit.ts`, `github-proof.ts`, `Execute`, `scheduled-work.ts`, `request.ts`, `digest`, `ref_node_util`, `promotion-pr.ts`, `office-time.ts`, `run-retrospective.ts`, `ownedPath`, `cto-collector.ts`, `readiness/failed-check-diagnosis.ts`, `currentAssignment`, `work.ts`, `retrospective-subject.ts`, `decide-review.ts`, `recovery-read-scope.ts`, `GitHubDelivery`, `shared.ts`, `holdReason`, `scan.ts`, `resume-arrivals.ts`, `worker-runtime.ts`, `checkedProjectKey`, `artifact`, `writer-admission.ts`, `ticket-stage-runner.ts`, `record-push.ts`, `accept-stage-result.ts`, `OfficeSnapshot`, `stopped-record.ts`, `dependencies.ts`, `publisher-target.ts`, `covered-alert/observe.ts`, `worker-completion.ts`, `authorization.ts`, `github-readiness.ts`, `process.ts`, `link-draft-issue.ts`, `assertDeliveryMayMutate`, `trial-pr-edit.ts`, `scheduler.ts`, `github-check-selection.ts`, `enrollment-gate.ts`, `CommandFailure`, `activeEffectId`, `observe-prs.ts`, `assignment-poll.ts`, `sign-in-unpark.ts`, `implementation-recovery.ts`, `delivery-retry.ts`, `original-git.ts`, `SectionTitle`, `marker-correction.ts`, `queue-repairs.ts`, `saved-prerequisite-handoff.ts`, `readBoundedBytesNoFollowSync`, `completedExecution`, `observe-github-merges.ts`, `coordination-pump.ts`, `HistoryRefusal`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12403100775193798 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `scheduled-work.ts`, `audit.ts`, `ref_node_util`, `maintenance/maintenance.ts`, `knowledge.ts`, `ownedPath`, `readiness/failed-check-diagnosis.ts`, `currentAssignment`, `shared.ts`, `http/commands.ts`, `TicketJob`, `observe-metadata-patch.ts`, `holdReason`, `worker-runtime.ts`, `checkedProjectKey`, `artifact`, `record-push.ts`, `projectPolicy`, `accept-stage-result.ts`, `OfficeSnapshot`, `dependencies.ts`, `covered-alert/observe.ts`, `failed-native-archive.ts`, `worker-completion.ts`, `release-marker-policy.ts`, `github-readiness.ts`, `authorization.ts`, `link-draft-issue.ts`, `assertDeliveryMayMutate`, `trial-pr-edit.ts`, `process.ts`, `github-check-selection.ts`, `ref_node_path`, `activeEffectId`, `observe-prs.ts`, `implementation-recovery.ts`, `sign-in-unpark.ts`, `marker-correction.ts`, `accessibility-sources.ts`, `run-accounting.ts`, `queue-repairs.ts`, `saved-prerequisite-handoff.ts`, `completedExecution`, `.activeClaims`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `Execute` be split into smaller, more focused modules?**
  _Cohesion score 0.06511746680286006 - nodes in this community are weakly interconnected._
- **Should `office-time.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07618283881315156 - nodes in this community are weakly interconnected._