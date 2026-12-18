# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2106 files · ~963,052 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11744 nodes · 56044 edges · 227 communities (217 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1664 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6a5d43fd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- PeoplePanel.tsx
- project-graphql.ts
- index.tsx
- request.ts
- metadata-admission.ts
- trial-proof.ts
- repair.ts
- Button
- run-retrospective.ts
- weekly-rollup.ts
- delivery-retry.ts
- cto-collector.ts
- jira-reads.ts
- App.tsx
- MapView.tsx
- conversations/conversations.ts
- action-facts.ts
- decide-review.ts
- vendor-issue.ts
- retrospective-facts.ts
- repair-activation.ts
- blocker-followups.ts
- sanitize
- linked-pickup.ts
- http/commands.ts
- Ticket
- TicketJob
- MaintenanceRun
- knowledge.ts
- incidents/routes.ts
- digest
- read-inventory.ts
- deploy-command.ts
- ref_node_crypto
- admit-improvement.ts
- observed.ts
- follow-office.ts
- agents.ts
- ref_node_sqlite
- deploy.ts
- ticket-stage-runner.ts
- jira-azure/issue-publication.ts
- state-parts.ts
- vendor-readback-action.ts
- incidents.ts
- github.ts
- requireProof
- repair-tip.ts
- Offices
- outbox.ts
- work.ts
- repairFreeze
- ProjectProgress
- installation-token.ts
- pr-observation-graphql.ts
- request-contract.ts
- activeEffectId
- read-only-stop.ts
- marker-correction.ts
- knowledge/routes.ts
- repair-session.ts
- recover-native.ts
- remove-candidate.ts
- metadata-recheck-cards.ts
- trial-pr-edit.ts
- jiraBinding
- OfficeScene.tsx
- offices.ts
- ITDeskBlockers.tsx
- features/workflow.ts
- ControlStore
- enrollment-gate.ts
- hours-history.ts
- handoff-admission.ts
- credential-spans.ts
- report-evidence.ts
- pre-tool-vendor-readback.ts
- board-preflight.ts
- accessibility-sources.ts
- classify-marked-commits.ts
- queue-repairs.ts
- assignment-poll.ts
- sign-in-unpark.ts
- Outbox.tsx
- shared.ts
- original-git.ts
- automated-publication.ts
- link-draft-issue.ts
- SectionTitle
- service-plist.ts
- ref_zod
- claude-session-context.ts
- private-draft.ts
- service-health.ts
- source-review-evidence.ts
- features.ts
- CaseDetails.tsx
- cost-ledger.ts
- telemetry.ts
- recorded-gh-command.ts
- assignment-prompt.ts
- pr-observation-graphql.ts
- investigation/wake.ts
- workflow-log/capture.ts
- WorkTime
- observe-github-merges.ts
- metered-runner.ts
- refresh-issue-state.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- snapshot-stores.ts
- notifications.ts
- excerpts.ts
- engine.ts
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- digest
- move-aside.ts
- run.ts
- publish-refresh.cjs
- delivery-task.ts
- provider-observation.ts
- intent.ts
- audit.ts
- schema-refusal.ts
- run-accounting.ts
- projects.ts
- process.ts
- display-check.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- readBoundedNoFollowSync
- archive-plan.cjs
- OfficeProject
- ref_node_util
- telemetry/report.ts
- conversation-recovery.ts
- github-check-selection.ts
- stale-base-update.ts
- assignment-poll-interval.ts
- useOfficePreferences.ts
- TimeBook.tsx
- ticket-evidence.ts
- recovery-read-scope.ts
- cms-handoff/capture.ts
- observe-prs.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- .getEffect
- reuse-quality.mjs
- claude-session-inventory.ts
- indeterminate
- history-budget.ts
- time-readback.ts
- .run
- quota-writer-attribution.ts
- timed-statements.ts
- reconcile-merges.cjs
- coordination.ts
- effect.ts
- poll-timings.ts
- repair-action.ts
- on-merge-sync.cjs
- pre-push-boundary.ts
- cms-handoff/ledger.ts
- controller-runtime.ts
- QuestionNotifications
- accept-stage-result.ts
- goal-reviews.ts
- unsent-time.ts
- spawn-command.ts
- resume-control.ts
- daily-cto.ts
- recover-source-scan.ts
- follow-deploy.ts
- transport.ts
- validate_pr_body.cjs
- Role
- time-scope.ts
- release-marker-policy.ts
- windowFor
- detail-html.cjs
- compare-handoffs.ts
- repair-publisher.ts
- serve-graph.cjs
- .emit
- DeploymentFence
- failed-native-files.ts
- validate_wiki_pr_body.cjs
- security.ts
- brain-suggestion.ts
- session-snapshot-cleanup.ts
- restoreInPlace
- candidate-workspace.ts
- dependabot-tracker-timeline.ts
- connectWith
- cms-handoff/selection.ts
- hours-approval.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- session-coverage.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- incident-command.ts
- scan.ts
- SessionBridge
- live-reach.ts
- wait-idle.ts
- codex.ts
- failed-native-archive.ts
- jira-to-do.ts
- InFlightOperations
- exit-failure.ts
- stopped-card/reconcile.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 826 edges
2. `TicketJob` - 463 edges
3. `digest()` - 413 edges
4. `GitHubDelivery` - 250 edges
5. `command()` - 246 edges
6. `holdReason()` - 203 edges
7. `currentAssignment()` - 190 edges
8. `workKey()` - 181 edges
9. `OfficeSnapshot` - 160 edges
10. `StageResult` - 156 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

## Import Cycles
- 2-file cycle: `server/overlord/investigation/wake.ts -> server/overlord/supervision/inbox.ts -> server/overlord/investigation/wake.ts`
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
- 3-file cycle: `server/overlord/investigation/dispatch.ts -> server/overlord/supervision/inbox.ts -> server/overlord/investigation/wake.ts -> server/overlord/investigation/dispatch.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`

## Communities (227 total, 10 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (43): settledSlackReadback(), slackRequestSettled(), vendorReadbackConversationHistory(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+35 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.12
Nodes (36): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+28 more)

### Community 2 - "project-graphql.ts"
Cohesion: 0.08
Nodes (73): Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane(), cardsAtStatus(), cardStatus() (+65 more)

### Community 3 - "index.tsx"
Cohesion: 0.06
Nodes (86): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+78 more)

### Community 4 - "request.ts"
Cohesion: 0.07
Nodes (79): accountedWrite(), publishedHead(), sha(), pinCourierAccount(), pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), MISSING_NATIVE_LINK, botAccount() (+71 more)

### Community 5 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (127): retryRead(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult() (+119 more)

### Community 6 - "trial-proof.ts"
Cohesion: 0.10
Nodes (48): keychainKeySource(), fetchTransport(), InstallationTokens, canonicalDigest(), changeDigest(), appTrial(), preview(), qualify() (+40 more)

### Community 7 - "repair.ts"
Cohesion: 0.07
Nodes (69): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+61 more)

### Community 8 - "Button"
Cohesion: 0.06
Nodes (80): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply(), review(), reconcile(), authors (+72 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (120): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), learningDigest() (+112 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (43): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons() (+35 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.14
Nodes (32): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+24 more)

### Community 12 - "cto-collector.ts"
Cohesion: 0.21
Nodes (16): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+8 more)

### Community 13 - "jira-reads.ts"
Cohesion: 0.07
Nodes (48): intakeMembership(), jiraReadbackPrompt(), jiraReconcilePrompt(), jiraTransitionPrompt(), plainResume(), readbackDispatchGuidance(), historicalQAInterruptions(), ticketHistory() (+40 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (79): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), lessonsView(), releaseSoundEvents (+71 more)

### Community 15 - "MapView.tsx"
Cohesion: 0.03
Nodes (104): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity() (+96 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (47): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+39 more)

### Community 17 - "action-facts.ts"
Cohesion: 0.07
Nodes (54): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+46 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (97): DailyCTOSummary, deliveryRoles, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction() (+89 more)

### Community 19 - "vendor-issue.ts"
Cohesion: 0.07
Nodes (40): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), GitHubIssuePublisher, hasIssueBody() (+32 more)

### Community 20 - "retrospective-facts.ts"
Cohesion: 0.10
Nodes (36): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+28 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.07
Nodes (71): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+63 more)

### Community 22 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (44): acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+36 more)

### Community 23 - "sanitize"
Cohesion: 0.06
Nodes (59): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+51 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.08
Nodes (75): refreshBacklogPromotionOutbox(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext, IntakeRequest (+67 more)

### Community 25 - "http/commands.ts"
Cohesion: 0.07
Nodes (49): configureNotices(), noticeState(), retryRecipientLookup(), clearOwnership(), quotaRestartDecision(), bindDiscoveryResume(), DiscoveryResumeInput, scopeNote() (+41 more)

### Community 26 - "Ticket"
Cohesion: 0.09
Nodes (33): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+25 more)

### Community 27 - "TicketJob"
Cohesion: 0.02
Nodes (218): BasePreflightBoardRetry, exhaustBasePreflight(), readQuotaCandidate(), quotaLinkedPR(), identity, input, publishedConflict(), pendingQuotaWriter() (+210 more)

### Community 28 - "MaintenanceRun"
Cohesion: 0.09
Nodes (32): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly() (+24 more)

### Community 29 - "knowledge.ts"
Cohesion: 0.05
Nodes (93): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+85 more)

### Community 30 - "incidents/routes.ts"
Cohesion: 0.03
Nodes (121): citationFault(), CitationSchema, SourceVersions, sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison() (+113 more)

### Community 31 - "digest"
Cohesion: 0.02
Nodes (310): recoverCTOInput(), candidateWorkspaceEnvironment(), assessOriginal(), privatePath(), observePrerequisites(), Candidate, recordedPush(), settledPushBoundary() (+302 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (57): INVENTORY_FILE, approvedReview(), approvedTargets(), checked(), digest, document, evidence, operation (+49 more)

### Community 33 - "deploy-command.ts"
Cohesion: 0.09
Nodes (45): controllerStartFailure(), controllerOf(), DeployCommandOptions, report(), status(), unfinishedDeployments(), Commit, DeployOutcome (+37 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.09
Nodes (71): ReleasedBy, packedConsumerPnpmRepair(), sha256(), canonical(), redactEvidence(), assessResumes(), Standing, CheckpointEligibility (+63 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.08
Nodes (60): initiativePolicy, Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches(), improvementEligible() (+52 more)

### Community 36 - "observed.ts"
Cohesion: 0.04
Nodes (94): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+86 more)

### Community 37 - "follow-office.ts"
Cohesion: 0.07
Nodes (54): ObservedIncident, Owners, checkpoint(), remember(), exists(), observerCommand(), ObserverIO, Drive (+46 more)

### Community 38 - "agents.ts"
Cohesion: 0.03
Nodes (102): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+94 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.09
Nodes (43): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+35 more)

### Community 40 - "deploy.ts"
Cohesion: 0.10
Nodes (57): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+49 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (83): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+75 more)

### Community 42 - "jira-azure/issue-publication.ts"
Cohesion: 0.13
Nodes (11): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+3 more)

### Community 43 - "state-parts.ts"
Cohesion: 0.13
Nodes (18): redactedText(), comparableRow(), START_EVENT_KINDS, START_STATE_SHAPES, withoutStartValue(), withoutStartValues(), LARGE_KEY_CHARS, plain() (+10 more)

### Community 44 - "vendor-readback-action.ts"
Cohesion: 0.10
Nodes (35): currentOutbox(), BacklogPromotionAction, WriterReads, deliveryRetryDecisions(), followupAction(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup() (+27 more)

### Community 45 - "incidents.ts"
Cohesion: 0.04
Nodes (108): capabilityBlockedReviews(), latestReviews(), attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), ObservedIncident, ObservedSubject (+100 more)

### Community 46 - "github.ts"
Cohesion: 0.08
Nodes (37): disqualifiedPlacements, initialBacklogStatus(), withGitHubOperation(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option (+29 more)

### Community 47 - "requireProof"
Cohesion: 0.09
Nodes (67): operatorRollbackCredential(), withWriteCredential(), OFFICE_REPOSITORY, branchChecklist(), Gate, originalEffect(), PullDescription, BranchQuality (+59 more)

### Community 48 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 49 - "Offices"
Cohesion: 0.17
Nodes (5): connectInitiative(), hasUnsavedOfficeMirror(), recoveryReadProject(), Offices, markCaptureStart()

### Community 50 - "outbox.ts"
Cohesion: 0.08
Nodes (38): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, backlogPromotionActionFields(), conversationResolved() (+30 more)

### Community 51 - "work.ts"
Cohesion: 0.07
Nodes (39): boundaryCrossed(), Crossing, Progress, CheckpointProgress, names(), nativeProof(), Step, effectiveCause() (+31 more)

### Community 52 - "repairFreeze"
Cohesion: 0.08
Nodes (49): replacedReadback(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), quotaRestartGuard(), quotaReplayBlocker() (+41 more)

### Community 54 - "installation-token.ts"
Cohesion: 0.13
Nodes (17): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, API_VERSION, HttpsTransport (+9 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "request-contract.ts"
Cohesion: 0.21
Nodes (12): contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats(), assertStrictOutputSchema() (+4 more)

### Community 57 - "activeEffectId"
Cohesion: 0.09
Nodes (54): OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), trackingIdentity(), coveredIssueReadback(), AlertContext, observeCoveredAlert(), observeOriginal() (+46 more)

### Community 58 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (36): nextAttemptAt(), jiraQueueProgress(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure() (+28 more)

### Community 59 - "marker-correction.ts"
Cohesion: 0.09
Nodes (52): Classification, applyCorrection(), moveBranch(), CorrectionInput, CorrectionOutcome, retain(), assertCorrectionCheckout(), assertMappedCheckout() (+44 more)

### Community 60 - "knowledge/routes.ts"
Cohesion: 0.10
Nodes (24): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+16 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.09
Nodes (41): reviewTask(), repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification (+33 more)

### Community 62 - "recover-native.ts"
Cohesion: 0.08
Nodes (37): harperReviewed(), maintenanceAction(), BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner() (+29 more)

### Community 63 - "remove-candidate.ts"
Cohesion: 0.05
Nodes (62): initialBacklog(), initialManualStart(), recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+54 more)

### Community 64 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (87): effectIdGuard(), admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+79 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (104): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+96 more)

### Community 66 - "jiraBinding"
Cohesion: 0.07
Nodes (71): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+63 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (64): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+56 more)

### Community 68 - "offices.ts"
Cohesion: 0.11
Nodes (34): featureItemComplete(), reconcileFeatureCompletion(), readEvidence(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+26 more)

### Community 69 - "ITDeskBlockers.tsx"
Cohesion: 0.13
Nodes (24): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason() (+16 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.07
Nodes (69): approveFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+61 more)

### Community 71 - "ControlStore"
Cohesion: 0.17
Nodes (3): Briefing, saveReviewBriefing(), ControlStore

### Community 72 - "enrollment-gate.ts"
Cohesion: 0.23
Nodes (19): compatible(), issueKey(), validatePrerequisites(), discoveryPrompt(), planPrompt(), currentApproval(), featureGate(), predecessorComplete() (+11 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.16
Nodes (29): Finding, spentHours(), ticketNumber(), correctHours(), HoursGrant, HoursResult, matches(), correctedPublication() (+21 more)

### Community 74 - "handoff-admission.ts"
Cohesion: 0.13
Nodes (32): actionKey(), bindings(), bound(), CATEGORIZED, claimed(), Entry, episodeAt(), executing() (+24 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 76 - "report-evidence.ts"
Cohesion: 0.19
Nodes (17): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), qaCriteria() (+9 more)

### Community 77 - "pre-tool-vendor-readback.ts"
Cohesion: 0.09
Nodes (43): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+35 more)

### Community 78 - "board-preflight.ts"
Cohesion: 0.07
Nodes (82): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), readQuotaEffects(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite() (+74 more)

### Community 79 - "accessibility-sources.ts"
Cohesion: 0.17
Nodes (24): previouslyAssigned(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields, handoffFinding() (+16 more)

### Community 80 - "classify-marked-commits.ts"
Cohesion: 0.12
Nodes (25): ClassifyInput, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+17 more)

### Community 81 - "queue-repairs.ts"
Cohesion: 0.12
Nodes (28): CheckoutMismatch, namedRepairIds(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+20 more)

### Community 82 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (42): cleanupDeliveryScratch(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+34 more)

### Community 83 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (23): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn() (+15 more)

### Community 84 - "Outbox.tsx"
Cohesion: 0.08
Nodes (32): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+24 more)

### Community 85 - "shared.ts"
Cohesion: 0.03
Nodes (136): ConversationRetry, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+128 more)

### Community 86 - "original-git.ts"
Cohesion: 0.22
Nodes (23): classifyMarkedCommits(), fetchMissingTips(), Git, hasCommit(), isSha(), Options, originalGit(), shallowBoundaries() (+15 more)

### Community 87 - "automated-publication.ts"
Cohesion: 0.13
Nodes (17): AppReadiness, AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, PROMPTS, WriteCredential (+9 more)

### Community 88 - "link-draft-issue.ts"
Cohesion: 0.15
Nodes (22): CARD_STATUS_QUERY, publicationClosingQuery, publishedClosingIssues(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), assertExistingPublication() (+14 more)

### Community 89 - "SectionTitle"
Cohesion: 0.07
Nodes (77): Conversation(), SendMessage, FeatureList(), Investigations(), reportHistory(), currentServices(), ServiceHealthPanel(), ServiceHealthRow() (+69 more)

### Community 90 - "service-plist.ts"
Cohesion: 0.15
Nodes (15): [cmd,...rawArgs], AppTrialCommandIO, Execute, releaseCommand(), ReleaseVerification, releaseCommitOf(), renderPlist(), Execute (+7 more)

### Community 91 - "ref_zod"
Cohesion: 0.07
Nodes (39): Fetch, NpmPublication, statementSchema, planningOwner(), SubjectFixSchema, recoveryKey(), followPolicy(), grant (+31 more)

### Community 92 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (7): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS

### Community 93 - "private-draft.ts"
Cohesion: 0.09
Nodes (79): automaticPickupStatus(), commandFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+71 more)

### Community 94 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+15 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.05
Nodes (85): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), recoverSourceScan(), IssueEvidence, matchesScannerObservation() (+77 more)

### Community 96 - "features.ts"
Cohesion: 0.08
Nodes (41): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureEvidenceRef, FeatureHandoff, FeatureHarnessAction (+33 more)

### Community 97 - "CaseDetails.tsx"
Cohesion: 0.13
Nodes (33): endpoint(), changeOverlordPause, digest, event, lesson, overlordCase, OverlordCase, OverlordLesson (+25 more)

### Community 98 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+16 more)

### Community 99 - "telemetry.ts"
Cohesion: 0.10
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+19 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "assignment-prompt.ts"
Cohesion: 0.15
Nodes (18): concernsInvestigation(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), contextPacket() (+10 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (52): githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), ObservedPR (+44 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.04
Nodes (130): descriptionContext(), historicalCopy(), reviewCopy(), safe(), parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), suggestionReceipt() (+122 more)

### Community 104 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (29): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory (+21 more)

### Community 105 - "WorkTime"
Cohesion: 0.06
Nodes (44): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), hash (+36 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 107 - "metered-runner.ts"
Cohesion: 0.05
Nodes (57): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+49 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.24
Nodes (10): { execFileSync }, fs, issueRefs(), main(), markClosed(), openThreadLineIndexes(), parseArgs(), path (+2 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.11
Nodes (34): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+26 more)

### Community 110 - "common.cjs"
Cohesion: 0.12
Nodes (33): main(), parse(), connections(), fs, main(), path, fs, main() (+25 more)

### Community 111 - "routing.cjs"
Cohesion: 0.17
Nodes (22): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatGithubRef(), fs, githubRefText() (+14 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.18
Nodes (22): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+14 more)

### Community 113 - "notifications.ts"
Cohesion: 0.06
Nodes (44): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+36 more)

### Community 114 - "excerpts.ts"
Cohesion: 0.39
Nodes (5): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory()

### Community 115 - "engine.ts"
Cohesion: 0.08
Nodes (11): ResumeProject, AzureMonitor, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), drainMaintenance() (+3 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.09
Nodes (50): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+42 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "digest"
Cohesion: 0.04
Nodes (109): displayBinding(), displayBySubject(), displayFailure(), displayIncident(), displaySpecs, displayEnabled(), incidentId(), authorizeRepair() (+101 more)

### Community 122 - "move-aside.ts"
Cohesion: 0.26
Nodes (16): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+8 more)

### Community 123 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 125 - "delivery-task.ts"
Cohesion: 0.12
Nodes (22): scratchInstructions(), deliveryTask(), Execute, readSuppliedInstructions(), runsInPrimaryCheckout(), SUPPLIED_INSTRUCTIONS_LIMIT, suppliedInstructionsBlock(), suppliedInstructionsCodexArguments() (+14 more)

### Community 126 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 127 - "intent.ts"
Cohesion: 0.06
Nodes (48): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+40 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 129 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 130 - "run-accounting.ts"
Cohesion: 0.12
Nodes (26): BoundedRead, done(), readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader (+18 more)

### Community 131 - "projects.ts"
Cohesion: 0.05
Nodes (73): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+65 more)

### Community 132 - "process.ts"
Cohesion: 0.06
Nodes (35): [id, job, ...extra], project, boundGitHubRunner(), credentialOptions(), displayDescendant(), inHistoryOf(), onMain(), PULL (+27 more)

### Community 133 - "display-check.ts"
Cohesion: 0.07
Nodes (54): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+46 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (33): qualify(), ApproachSchema, maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS (+25 more)

### Community 139 - "readBoundedNoFollowSync"
Cohesion: 0.12
Nodes (27): sourceGap, coverage, sourceMarker, unassigned(), readBoundedNoFollowSync(), accountKey(), currentSubscription(), attachments (+19 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "OfficeProject"
Cohesion: 0.08
Nodes (43): IntakeView, archiveOldReports(), RETAINED_REPORTS, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+35 more)

### Community 142 - "ref_node_util"
Cohesion: 0.06
Nodes (89): pendingQuotaBaseRecovery(), reviewedImplementer(), verifyQuotaWriterReview(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, reviewEvidenceProblem() (+81 more)

### Community 143 - "telemetry/report.ts"
Cohesion: 0.20
Nodes (16): CostEntry, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 144 - "conversation-recovery.ts"
Cohesion: 0.14
Nodes (40): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), pumpIT(), queuedITMessage() (+32 more)

### Community 145 - "github-check-selection.ts"
Cohesion: 0.05
Nodes (79): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+71 more)

### Community 146 - "stale-base-update.ts"
Cohesion: 0.08
Nodes (57): inspect(), quotaEffects(), assertQuotaEffectsSettled(), inspectionOverrides(), DeliveryAuthorityInput, retiredStageClaim(), subjectEffects(), admissionMarker() (+49 more)

### Community 147 - "assignment-poll-interval.ts"
Cohesion: 0.13
Nodes (21): cleanupDue(), BACKLOG_PROMOTION, defaultPickupStatus(), closingPull(), assignProducedIssue(), readBackRepairAssignments(), repairInPickupLane(), candidateOwner() (+13 more)

### Community 148 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 149 - "TimeBook.tsx"
Cohesion: 0.11
Nodes (32): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+24 more)

### Community 150 - "ticket-evidence.ts"
Cohesion: 0.07
Nodes (45): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+37 more)

### Community 151 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (47): openPullInventory(), CallCounts, currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned(), scopes, STAGES, PollOutcome (+39 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (58): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+50 more)

### Community 153 - "observe-prs.ts"
Cohesion: 0.08
Nodes (46): retireBotClosedPRs(), resumeProviderReviews(), mergedByOwner(), observe(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), ownerMerged() (+38 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.16
Nodes (22): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+14 more)

### Community 157 - ".getEffect"
Cohesion: 0.04
Nodes (91): closure(), comment(), ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue (+83 more)

### Community 158 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (10): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+2 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "indeterminate"
Cohesion: 0.14
Nodes (25): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+17 more)

### Community 161 - "history-budget.ts"
Cohesion: 0.12
Nodes (15): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+7 more)

### Community 162 - "time-readback.ts"
Cohesion: 0.12
Nodes (24): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+16 more)

### Community 163 - ".run"
Cohesion: 0.12
Nodes (19): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), boundCodexResult(), claudeArguments(), claudeDiscussionArguments() (+11 more)

### Community 164 - "quota-writer-attribution.ts"
Cohesion: 0.14
Nodes (23): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, codexHome(), createdAt(), dayDirs() (+15 more)

### Community 165 - "timed-statements.ts"
Cohesion: 0.14
Nodes (16): snapshot(), snapshotText(), StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText() (+8 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "coordination.ts"
Cohesion: 0.07
Nodes (56): MergeNotifications, reconcileNoticeConfirmations(), pendingCoveredBinding(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), alertIssueHasActiveOwner(), captureWriterBinding(), coveringDeliveryOwnsAlert() (+48 more)

### Community 168 - "effect.ts"
Cohesion: 0.16
Nodes (15): HarnessEffect, NEEDS_EFFECT_ID, runGuard(), NOT_LANDED_SETTLE_MS, settleNotLanded(), matchingField(), MetadataPatchObserver, observedResponse() (+7 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "repair-action.ts"
Cohesion: 0.11
Nodes (16): ENDED, gatedStages(), workerDrainRefusal(), boardAction(), InventoryEntry, Publisher, worker(), WRITE_INVENTORY (+8 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.12
Nodes (39): fs, main(), path, { spawnSync }, hasSymlinkComponent(), substantive(), fieldSpan(), frontmatterProblems() (+31 more)

### Community 172 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 173 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (37): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+29 more)

### Community 174 - "controller-runtime.ts"
Cohesion: 0.13
Nodes (16): projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option(), realMachine(), runController() (+8 more)

### Community 176 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (102): currentBoundWorker(), readBoundRecovery(), readBoundResult(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+94 more)

### Community 177 - "goal-reviews.ts"
Cohesion: 0.15
Nodes (20): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+12 more)

### Community 178 - "unsent-time.ts"
Cohesion: 0.17
Nodes (15): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, dueReadback(), missedSinceVerified(), readBackTime() (+7 more)

### Community 179 - "spawn-command.ts"
Cohesion: 0.13
Nodes (21): ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), At, Errno (+13 more)

### Community 180 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 181 - "daily-cto.ts"
Cohesion: 0.16
Nodes (15): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), DailyResultSchema (+7 more)

### Community 182 - "recover-source-scan.ts"
Cohesion: 0.12
Nodes (23): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, digest(), manifest (+15 more)

### Community 183 - "follow-deploy.ts"
Cohesion: 0.10
Nodes (40): activatedFollow(), binding(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), readActiveRelease(), BUILD_ENV (+32 more)

### Community 184 - "transport.ts"
Cohesion: 0.17
Nodes (13): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, config(), ghLaunchProfile(), verify() (+5 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "Role"
Cohesion: 0.07
Nodes (82): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+74 more)

### Community 187 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 192 - "repair-publisher.ts"
Cohesion: 0.19
Nodes (7): TrialProvider, RepairAction, Access, repairPublisher(), RepairTransport, Request, EffectReadback

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - ".emit"
Cohesion: 0.06
Nodes (42): reconcileConversation(), queueAttestedMetadataReview(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection (+34 more)

### Community 195 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 196 - "failed-native-files.ts"
Cohesion: 0.11
Nodes (18): author, card, checkout, comment, commit, failure, final, initial (+10 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "security.ts"
Cohesion: 0.13
Nodes (17): redactCredentials(), redactUnquoted(), BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, isJsonText() (+9 more)

### Community 199 - "brain-suggestion.ts"
Cohesion: 0.14
Nodes (16): Origin, previewResult, PrivatePreview, safe(), suggestion, suggestionInstruction, text, command (+8 more)

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 202 - "candidate-workspace.ts"
Cohesion: 0.15
Nodes (22): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+14 more)

### Community 203 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+2 more)

### Community 204 - "connectWith"
Cohesion: 0.33
Nodes (6): health(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 205 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 206 - "hours-approval.ts"
Cohesion: 0.25
Nodes (7): approval, binding, commit, entry, hash, HoursReport, hoursReports

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "session-coverage.ts"
Cohesion: 0.43
Nodes (7): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 216 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 217 - "scan.ts"
Cohesion: 0.10
Nodes (26): dueSlackReread(), rereadUncertainSlack(), runningRevision(), runningRevision(), runningRevision(), RequestContext, ServiceContext, OfficeConfigInputs (+18 more)

### Community 219 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 220 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 221 - "codex.ts"
Cohesion: 0.70
Nodes (4): codexArguments(), codexDiscussionArguments(), codexRepairArguments(), invocation()

### Community 222 - "failed-native-archive.ts"
Cohesion: 0.11
Nodes (25): project, [projectId, jobId, ...extra], dailyCheckpointRoute(), Project, file, project, root, projectById() (+17 more)

### Community 223 - "jira-to-do.ts"
Cohesion: 0.12
Nodes (30): deliveryIntakeBlocker(), appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues(), anotherTrackerOwnsPR() (+22 more)

### Community 225 - "exit-failure.ts"
Cohesion: 0.60
Nodes (3): exitFailure(), MONTHS, providerLimit()

### Community 228 - "stopped-card/reconcile.ts"
Cohesion: 0.06
Nodes (78): expiredRefusal(), originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), requireEmptyWriter(), unreplayableQuotaWriter(), latestWriterRun() (+70 more)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `scheduled-work.ts`, `project-graphql.ts`, `request.ts`, `metadata-admission.ts`, `trial-proof.ts`, `run-retrospective.ts`, `weekly-rollup.ts`, `delivery-retry.ts`, `jira-reads.ts`, `conversations/conversations.ts`, `action-facts.ts`, `decide-review.ts`, `vendor-issue.ts`, `retrospective-facts.ts`, `repair-activation.ts`, `blocker-followups.ts`, `sanitize`, `linked-pickup.ts`, `http/commands.ts`, `Ticket`, `TicketJob`, `MaintenanceRun`, `knowledge.ts`, `incidents/routes.ts`, `digest`, `ref_node_crypto`, `admit-improvement.ts`, `observed.ts`, `follow-office.ts`, `agents.ts`, `deploy.ts`, `ticket-stage-runner.ts`, `jira-azure/issue-publication.ts`, `state-parts.ts`, `vendor-readback-action.ts`, `incidents.ts`, `github.ts`, `requireProof`, `Offices`, `outbox.ts`, `repairFreeze`, `ProjectProgress`, `request-contract.ts`, `activeEffectId`, `read-only-stop.ts`, `marker-correction.ts`, `knowledge/routes.ts`, `recover-native.ts`, `remove-candidate.ts`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `jiraBinding`, `offices.ts`, `ITDeskBlockers.tsx`, `features/workflow.ts`, `enrollment-gate.ts`, `hours-history.ts`, `pre-tool-vendor-readback.ts`, `board-preflight.ts`, `accessibility-sources.ts`, `classify-marked-commits.ts`, `queue-repairs.ts`, `assignment-poll.ts`, `sign-in-unpark.ts`, `original-git.ts`, `automated-publication.ts`, `link-draft-issue.ts`, `private-draft.ts`, `source-review-evidence.ts`, `cost-ledger.ts`, `assignment-prompt.ts`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `workflow-log/capture.ts`, `WorkTime`, `observe-github-merges.ts`, `jira-time.ts`, `notifications.ts`, `engine.ts`, `HistoryRefusal`, `session-bridge.ts`, `digest`, `run.ts`, `delivery-task.ts`, `provider-observation.ts`, `intent.ts`, `audit.ts`, `run-accounting.ts`, `process.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `readBoundedNoFollowSync`, `OfficeProject`, `ref_node_util`, `conversation-recovery.ts`, `github-check-selection.ts`, `stale-base-update.ts`, `assignment-poll-interval.ts`, `ticket-evidence.ts`, `cms-handoff/capture.ts`, `observe-prs.ts`, `.getEffect`, `indeterminate`, `time-readback.ts`, `coordination.ts`, `effect.ts`, `repair-action.ts`, `cms-handoff/ledger.ts`, `controller-runtime.ts`, `QuestionNotifications`, `accept-stage-result.ts`, `goal-reviews.ts`, `unsent-time.ts`, `resume-control.ts`, `recover-source-scan.ts`, `Role`, `time-scope.ts`, `repair-publisher.ts`, `.emit`, `brain-suggestion.ts`, `candidate-workspace.ts`, `dependabot-tracker-timeline.ts`, `scan.ts`, `SessionBridge`, `failed-native-archive.ts`, `jira-to-do.ts`, `stopped-card/reconcile.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07982583454281568 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `audit.ts`, `request.ts`, `metadata-admission.ts`, `ref_node_util`, `action-facts.ts`, `github-check-selection.ts`, `stale-base-update.ts`, `http/commands.ts`, `observe-prs.ts`, `TicketJob`, `.getEffect`, `.run`, `observed.ts`, `quota-writer-attribution.ts`, `effect.ts`, `vendor-readback-action.ts`, `cms-handoff/ledger.ts`, `accept-stage-result.ts`, `outbox.ts`, `recover-source-scan.ts`, `activeEffectId`, `Role`, `marker-correction.ts`, `release-marker-policy.ts`, `repair-session.ts`, `recover-native.ts`, `remove-candidate.ts`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `.emit`, `failed-native-files.ts`, `pre-tool-vendor-readback.ts`, `board-preflight.ts`, `queue-repairs.ts`, `shared.ts`, `failed-native-archive.ts`, `source-review-evidence.ts`, `stopped-card/reconcile.ts`, `investigation/wake.ts`, `WorkTime`, `digest`, `intent.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1191919191919192 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `audit.ts`, `scheduled-work.ts`, `project-graphql.ts`, `index.tsx`, `request.ts`, `metadata-admission.ts`, `run-retrospective.ts`, `delivery-retry.ts`, `cto-collector.ts`, `ref_node_util`, `App.tsx`, `conversations/conversations.ts`, `github-check-selection.ts`, `stale-base-update.ts`, `assignment-poll-interval.ts`, `decide-review.ts`, `recovery-read-scope.ts`, `linked-pickup.ts`, `observe-prs.ts`, `.getEffect`, `digest`, `ref_node_crypto`, `agents.ts`, `coordination.ts`, `effect.ts`, `ticket-stage-runner.ts`, `incidents.ts`, `accept-stage-result.ts`, `outbox.ts`, `repairFreeze`, `ProjectProgress`, `activeEffectId`, `Role`, `marker-correction.ts`, `read-only-stop.ts`, `recover-native.ts`, `remove-candidate.ts`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `.emit`, `ITDeskBlockers.tsx`, `enrollment-gate.ts`, `board-preflight.ts`, `queue-repairs.ts`, `sign-in-unpark.ts`, `shared.ts`, `original-git.ts`, `link-draft-issue.ts`, `scan.ts`, `SectionTitle`, `jira-to-do.ts`, `stopped-card/reconcile.ts`, `investigation/wake.ts`, `workflow-log/capture.ts`, `WorkTime`, `observe-github-merges.ts`, `HistoryRefusal`, `delivery-task.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07641272020132693 - nodes in this community are weakly interconnected._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06147978642257818 - nodes in this community are weakly interconnected._