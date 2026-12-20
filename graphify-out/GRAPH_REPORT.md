# Graph Report - the-office  (2026-12-20)

## Corpus Check
- 1970 files · ~892,098 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10846 nodes · 51411 edges · 233 communities (223 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1495 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0fe05d6a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- PeoplePanel.tsx
- covered-alert/observe.ts
- officeTime
- request.ts
- metadata-admission.ts
- coordination.ts
- repair.ts
- index.tsx
- run-retrospective.ts
- knowledge.ts
- observed.ts
- DrawerTopic.tsx
- jira-stage.ts
- App.tsx
- AssignmentKnowledge.tsx
- file-lesson-issue.ts
- work.ts
- decide-review.ts
- store/effects.ts
- retrospective-subject.ts
- app-config.ts
- blocker-followups.ts
- timed-statements.ts
- handsOff
- http/commands.ts
- transition-readback.ts
- github-delivery.ts
- Engine
- checkedProjectKey
- judge-resumes.ts
- cost-ledger.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- admit-improvement.ts
- Lesson
- holdReason
- agents.ts
- ref_node_sqlite
- controller-runtime.ts
- ticket-stage-runner.ts
- jira-azure/issue-publication.ts
- state-parts.ts
- ref_zod
- incidents.ts
- assignment-poll.ts
- tracking-issue.ts
- deploy-command.ts
- Offices
- outbox.ts
- stopped-record.ts
- it-specialist.ts
- Outbox.tsx
- identity-runtime.ts
- pr-observation-graphql.ts
- config.ts
- engine.ts
- failed-native-archive.ts
- github-check-selection.ts
- evidence-text.ts
- conversations/slack.ts
- checkpoint-completion.ts
- assertDeliveryMayMutate
- metadata-recheck-cards.ts
- trial-pr-edit.ts
- .emit
- OfficeScene.tsx
- .transaction
- ITDeskBlockers.tsx
- process.ts
- accessibility-sources.ts
- own-work.ts
- hours-history.ts
- routing.ts
- credential-spans.ts
- report-evidence.ts
- pre-tool-vendor-readback.ts
- .getEffect
- write-boundary.ts
- brain-suggestion.ts
- vendor-readback-action.ts
- github.ts
- route-activation.ts
- control-store.ts
- delivery-retry.ts
- original-git.ts
- move-aside.ts
- source-scan-archive.ts
- readiness/failed-check-diagnosis.ts
- indeterminate
- poll-timings.ts
- MaintenanceRun
- enrollment-gate.ts
- service-health.ts
- source-review-evidence.ts
- QuestionStepper.tsx
- supersedingDelivery
- time-scope.ts
- run-accounting.ts
- draft-provenance.ts
- workflow-log/capture.ts
- pr-observation-graphql.ts
- GitHubDelivery
- readBoundedBytesNoFollowSync
- redactEvidence
- observe-github-merges.ts
- call-scope.ts
- refresh-issue-state.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- snapshot-stores.ts
- recovery-read-scope.ts
- transport.ts
- resolve-recipient.ts
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- assignment-prompt.ts
- owned-artifact.ts
- investigations/ledger.ts
- publish-refresh.cjs
- sign-in-unpark.ts
- provider-observation.ts
- landed-fix.ts
- provider-evidence.ts
- projectPolicy
- release-marker-stop.ts
- projects.ts
- display-check.ts
- quota-writer-attribution.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- writer-admission.ts
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- sanitize
- useLiveTiming.ts
- telemetry/report.ts
- it-request.ts
- pnpm-age-violation.ts
- shared.ts
- features.ts
- preferences-store.ts
- TelemetryPanel.tsx
- vendor-issue-operator.ts
- bot-redo/ledger.ts
- cms-handoff/capture.ts
- wiki-check.ts
- trial-packet.ts
- session-scope.ts
- recorded-gh-command.ts
- edit-qualification.ts
- unit-test-scope.mjs
- claude-session-inventory.ts
- scan.ts
- history-budget.ts
- proof-comment.ts
- worker-runtime.ts
- windowFor
- conversations/conversations.ts
- reconcile-merges.cjs
- model-routes.ts
- observe-prs.ts
- records.ts
- time-ledger.ts
- on-merge-sync.cjs
- pre-push-boundary.ts
- cms-handoff/ledger.ts
- Role
- work-results.ts
- StageResult
- goal-reviews.ts
- spawn-command.ts
- audit.ts
- incidents/routes.ts
- ControlStore
- scoped-reads.ts
- service-plist.ts
- delivery-task.ts
- validate_pr_body.cjs
- experience.ts
- original-evidence.ts
- release-marker-policy.ts
- authorization.ts
- detail-html.cjs
- compare-handoffs.ts
- OfficeConfigView.tsx
- serve-graph.cjs
- offices.ts
- index.ts
- resume-control.ts
- validate_wiki_pr_body.cjs
- turn.ts
- DeploymentFence
- intent.ts
- restoreInPlace
- continue-ownership-read.ts
- ref_node_crypto
- security.ts
- assignment-poll-interval.ts
- daily-cto.ts
- recovery-ledger.ts
- qa-plan-retry.ts
- slack-supersession.ts
- salvage-worktree.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- push-credentials.ts
- CommittedBrain
- daily-goal-coverage.ts
- lifecycle/contract.ts
- wait-idle.ts
- ref_node_os
- dependabot-tracker-timeline.ts
- pr-conversation-comment.ts
- jira-attempts.ts
- merge.ts
- continue-access-only-plan.ts
- BrainReader
- SessionBridge
- reuse-quality.mjs
- InFlightOperations
- JiraWorklogTransport
- highestStableAtLeast

## God Nodes (most connected - your core abstractions)
1. `Store` - 771 edges
2. `TicketJob` - 460 edges
3. `digest()` - 396 edges
4. `GitHubDelivery` - 247 edges
5. `command()` - 215 edges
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
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (233 total, 10 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (53): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), dueSlackReread(), rereadUncertainSlack() (+45 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (38): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+30 more)

### Community 2 - "covered-alert/observe.ts"
Cohesion: 0.03
Nodes (132): initialManualStart(), recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+124 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (124): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+116 more)

### Community 4 - "request.ts"
Cohesion: 0.14
Nodes (34): assertAutomationAuthority(), rebaseComment(), botOf(), RedoPayload, retirePreparation(), checkboxArgs(), checkedBox(), renovateControl() (+26 more)

### Community 5 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (128): runHarnessStage(), reviewedDescription(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite() (+120 more)

### Community 6 - "coordination.ts"
Cohesion: 0.05
Nodes (60): MergeNotifications, reconcileNoticeConfirmations(), automaticPickupStatus(), savePickup(), admitQueuedReview(), compatible(), dependencyCompletionKey(), dependencyEligibility() (+52 more)

### Community 7 - "repair.ts"
Cohesion: 0.16
Nodes (27): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, distinct() (+19 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (109): lessonDecisionState(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors (+101 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (108): bindLegacyRetries(), LEGACY_LIMIT, ActionFact, harperReviewed(), maintenanceAction(), BLOCKING, BlockingTrigger, blockingTrigger() (+100 more)

### Community 10 - "knowledge.ts"
Cohesion: 0.05
Nodes (53): knowledgeActivity(), knowledgeActivityPage(), brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), learningSignals() (+45 more)

### Community 11 - "observed.ts"
Cohesion: 0.08
Nodes (44): DeclaredReviewInput, WriterHandoff, writerHandoffSchema, recordAcceptedKnowledge(), recordCitations(), sameSubject(), knowledgeCitation(), lessonCitation() (+36 more)

### Community 12 - "DrawerTopic.tsx"
Cohesion: 0.04
Nodes (89): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, createConversationDrafts(), BrainDrawer(), KnowledgeMotion, KnowledgeReveal() (+81 more)

### Community 13 - "jira-stage.ts"
Cohesion: 0.05
Nodes (71): ctoChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, intakeMembership(), jiraReadbackPrompt() (+63 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (81): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+73 more)

### Community 15 - "AssignmentKnowledge.tsx"
Cohesion: 0.14
Nodes (20): guidanceExcerpt(), ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText() (+12 more)

### Community 16 - "file-lesson-issue.ts"
Cohesion: 0.06
Nodes (54): diagnosticProof(), ownedArtifact(), rawHash(), recoverDiscovery(), scopeNote(), GitHubOperations, discoveredAuthor(), routeCutover() (+46 more)

### Community 17 - "work.ts"
Cohesion: 0.08
Nodes (31): stoppedDeliveryTitle(), FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), effectiveCause() (+23 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (91): writerOutbox(), failedCheckUrl(), packageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+83 more)

### Community 19 - "store/effects.ts"
Cohesion: 0.07
Nodes (31): featureById(), Link, linkFeature(), FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications() (+23 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (52): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+44 more)

### Community 21 - "app-config.ts"
Cohesion: 0.10
Nodes (35): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+27 more)

### Community 22 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (51): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+43 more)

### Community 23 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 24 - "handsOff"
Cohesion: 0.07
Nodes (80): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+72 more)

### Community 25 - "http/commands.ts"
Cohesion: 0.06
Nodes (58): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+50 more)

### Community 26 - "transition-readback.ts"
Cohesion: 0.09
Nodes (38): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+30 more)

### Community 27 - "github-delivery.ts"
Cohesion: 0.02
Nodes (204): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), writerRestartInstruction(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+196 more)

### Community 28 - "Engine"
Cohesion: 0.09
Nodes (3): DirectoryConnection, ResumeProject, Engine

### Community 29 - "checkedProjectKey"
Cohesion: 0.05
Nodes (88): assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens() (+80 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (49): absent(), IncidentLedger, isOpen(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress() (+41 more)

### Community 31 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (26): NOT_LANDED_SETTLE_MS, settleNotLanded(), likePrefix(), costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress() (+18 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (58): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, deployLockPath(), writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked() (+50 more)

### Community 33 - "deploy.ts"
Cohesion: 0.09
Nodes (59): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), ControllerEffects, DEPLOY_PROJECT (+51 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (78): quotaReplayBlocker(), restartStoppedWriters(), unchangedSinceAccepted(), ordinaryWriterRestart(), releaseFunds(), stoppedWriter(), stoppedWriterRun(), writerRestartCandidate() (+70 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.08
Nodes (54): initiativePolicy, Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches(), improvementEligible() (+46 more)

### Community 36 - "Lesson"
Cohesion: 0.07
Nodes (67): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), coverageGuidance(), coverageInputs() (+59 more)

### Community 37 - "holdReason"
Cohesion: 0.03
Nodes (249): readBoundResult(), inspect(), cleanupDeliveryScratch(), observePrerequisites(), closeoutReceipt(), resumeReviewedMerge(), assertCoreCloseoutCoverage(), Assessment (+241 more)

### Community 38 - "agents.ts"
Cohesion: 0.04
Nodes (70): followupReadOnly(), itChatPrompt(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT, PickupSchema (+62 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (69): assessmentSubject(), privateInventory(), ActiveRelease, readActiveRelease(), backupDependencies(), record(), RecoveryDependency, backupObserver() (+61 more)

### Community 40 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (21): project, [projectId, jobId, ...extra], [id, job, ...extra], project, DATA, file, project, root (+13 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (88): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+80 more)

### Community 42 - "jira-azure/issue-publication.ts"
Cohesion: 0.13
Nodes (11): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+3 more)

### Community 43 - "state-parts.ts"
Cohesion: 0.19
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 44 - "ref_zod"
Cohesion: 0.11
Nodes (21): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), BrainStatusSchema, identity, GateMark (+13 more)

### Community 45 - "incidents.ts"
Cohesion: 0.05
Nodes (77): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), identity(), reserved (+69 more)

### Community 46 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (55): currentOutbox(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+47 more)

### Community 47 - "tracking-issue.ts"
Cohesion: 0.11
Nodes (36): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), knownDependabotTracker(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor() (+28 more)

### Community 48 - "deploy-command.ts"
Cohesion: 0.07
Nodes (60): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+52 more)

### Community 49 - "Offices"
Cohesion: 0.16
Nodes (4): connectInitiative(), recoveryReadProject(), Offices, markCaptureStart()

### Community 50 - "outbox.ts"
Cohesion: 0.10
Nodes (32): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+24 more)

### Community 51 - "stopped-record.ts"
Cohesion: 0.08
Nodes (51): boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, LANES, COLLECTORS, SOURCE_OF (+43 more)

### Community 52 - "it-specialist.ts"
Cohesion: 0.12
Nodes (23): replacedReadback(), heldFor(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait(), informationalRecovery(), publishITReport() (+15 more)

### Community 53 - "Outbox.tsx"
Cohesion: 0.08
Nodes (36): checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, DAYS, dueLessonDecisions(), easternWeek() (+28 more)

### Community 54 - "identity-runtime.ts"
Cohesion: 0.08
Nodes (30): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+22 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "config.ts"
Cohesion: 0.11
Nodes (55): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), captureRequest(), automaticIntakeWait(), planningContext(), confirmBrief() (+47 more)

### Community 57 - "engine.ts"
Cohesion: 0.10
Nodes (31): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+23 more)

### Community 58 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (50): operatorRollbackCredential(), dailyCheckpointRoute(), Project, projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope() (+42 more)

### Community 59 - "github-check-selection.ts"
Cohesion: 0.14
Nodes (28): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, CurrentChecksFailed (+20 more)

### Community 60 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 61 - "conversations/slack.ts"
Cohesion: 0.09
Nodes (24): comparableSlackText(), labelIsUrl(), address, github, issue, jira, parse(), providerEmail() (+16 more)

### Community 62 - "checkpoint-completion.ts"
Cohesion: 0.14
Nodes (16): brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion, digest, file, followup (+8 more)

### Community 63 - "assertDeliveryMayMutate"
Cohesion: 0.05
Nodes (80): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+72 more)

### Community 64 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (94): admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup() (+86 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.11
Nodes (49): bindEditPacket(), editPatchTarget(), editPreState(), assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork() (+41 more)

### Community 66 - ".emit"
Cohesion: 0.07
Nodes (70): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+62 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (67): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+59 more)

### Community 68 - ".transaction"
Cohesion: 0.08
Nodes (35): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), featureItemComplete(), reconcileFeatureCompletion(), failEvidenceCapture(), failCapture() (+27 more)

### Community 69 - "ITDeskBlockers.tsx"
Cohesion: 0.16
Nodes (20): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics() (+12 more)

### Community 70 - "process.ts"
Cohesion: 0.06
Nodes (63): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+55 more)

### Community 71 - "accessibility-sources.ts"
Cohesion: 0.15
Nodes (26): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), observeSourceComparison(), actionable(), affectedScopes, assignedAsExpected(), Finding (+18 more)

### Community 72 - "own-work.ts"
Cohesion: 0.13
Nodes (22): finishedSubjectResolution(), applies(), readOnlyStopNote(), readOnlyStopReadback(), Stopped, withoutReadOnlyStop(), readOnlyStop(), ACTIVE (+14 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.11
Nodes (32): Finding, Attempt, spentHours(), ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt (+24 more)

### Community 74 - "routing.ts"
Cohesion: 0.11
Nodes (22): accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota() (+14 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 76 - "report-evidence.ts"
Cohesion: 0.15
Nodes (23): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+15 more)

### Community 77 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (39): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+31 more)

### Community 78 - ".getEffect"
Cohesion: 0.03
Nodes (210): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite() (+202 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.16
Nodes (18): appCredential(), GitHubIdentityRuntime, appToken(), bindingOf(), changeDigest(), claimRefusal(), executeGitHubWrite(), Identified (+10 more)

### Community 80 - "brain-suggestion.ts"
Cohesion: 0.17
Nodes (17): Origin, prepareSuggestion(), previewResult, PrivatePreview, safe(), suggestion, text, deliveryPreview() (+9 more)

### Community 81 - "vendor-readback-action.ts"
Cohesion: 0.17
Nodes (21): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, ActionState, vendorReadbackAction(), vendorReadbackInvestigation(), vendorReadbackInvestigationAlias(), vendorReadbackRoute() (+13 more)

### Community 82 - "github.ts"
Cohesion: 0.07
Nodes (36): GitHubMonitor, responseBody(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp() (+28 more)

### Community 83 - "route-activation.ts"
Cohesion: 0.15
Nodes (30): ActiveEntry, RouteEntry, prEditProofRefusal(), appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+22 more)

### Community 84 - "control-store.ts"
Cohesion: 0.19
Nodes (8): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 85 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (45): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+37 more)

### Community 86 - "original-git.ts"
Cohesion: 0.20
Nodes (25): fetchMissingTips(), hasCommit(), isSha(), Options, originalGit(), shallowBoundaries(), unreadable(), walkCommits() (+17 more)

### Community 87 - "move-aside.ts"
Cohesion: 0.26
Nodes (16): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+8 more)

### Community 88 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+11 more)

### Community 89 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.18
Nodes (19): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), safeName(), selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+11 more)

### Community 90 - "indeterminate"
Cohesion: 0.10
Nodes (43): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+35 more)

### Community 91 - "poll-timings.ts"
Cohesion: 0.10
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+5 more)

### Community 92 - "MaintenanceRun"
Cohesion: 0.07
Nodes (48): readRepo(), closingPull(), assignProducedIssue(), ProducedIssue, Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate() (+40 more)

### Community 93 - "enrollment-gate.ts"
Cohesion: 0.13
Nodes (51): createFeature(), featureEffectGate(), assertEnrollable(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled(), featureGate() (+43 more)

### Community 94 - "service-health.ts"
Cohesion: 0.12
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), PROJECT_BINDINGS, providers (+15 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (74): baseline, BaselineClaim, checkSourceComparison(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding() (+66 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 97 - "supersedingDelivery"
Cohesion: 0.31
Nodes (8): finishSupersededReadback(), projectSlackDeliveries(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery(), slackHealth()

### Community 98 - "time-scope.ts"
Cohesion: 0.13
Nodes (30): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+22 more)

### Community 99 - "run-accounting.ts"
Cohesion: 0.06
Nodes (55): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, codexHome() (+47 more)

### Community 100 - "draft-provenance.ts"
Cohesion: 0.12
Nodes (33): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+25 more)

### Community 101 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (29): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+21 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (56): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+48 more)

### Community 103 - "GitHubDelivery"
Cohesion: 0.04
Nodes (72): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), CheckoutMismatch (+64 more)

### Community 104 - "readBoundedBytesNoFollowSync"
Cohesion: 0.23
Nodes (11): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason, byteIdentity(), readBoundedBytesNoFollowSync() (+3 more)

### Community 105 - "redactEvidence"
Cohesion: 0.11
Nodes (28): sourceVersions(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactEvidence(), redactUnquoted(), admitRepairWaits() (+20 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.05
Nodes (66): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+58 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.24
Nodes (10): { execFileSync }, fs, issueRefs(), main(), markClosed(), openThreadLineIndexes(), parseArgs(), path (+2 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.11
Nodes (38): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+30 more)

### Community 110 - "common.cjs"
Cohesion: 0.16
Nodes (24): fs, main(), path, crypto, ensureInside(), { execFileSync }, fs, hasSymlinkComponent() (+16 more)

### Community 111 - "routing.cjs"
Cohesion: 0.13
Nodes (26): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+18 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 113 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (47): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+39 more)

### Community 114 - "transport.ts"
Cohesion: 0.16
Nodes (15): Original, originalCacheObservation(), attemptTimestamp(), Run, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead (+7 more)

### Community 115 - "resolve-recipient.ts"
Cohesion: 0.17
Nodes (14): DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search, searchIds() (+6 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.13
Nodes (35): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+27 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (23): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, InventoryScan, ContextThread (+15 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "assignment-prompt.ts"
Cohesion: 0.11
Nodes (23): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+15 more)

### Community 122 - "owned-artifact.ts"
Cohesion: 0.14
Nodes (22): read(), ghLogCacheEvidence(), acceptedCheckpointResult(), BoundedBytes, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), readOwnedSessionArtifact() (+14 more)

### Community 123 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (65): failureOutranks(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource() (+57 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 125 - "sign-in-unpark.ts"
Cohesion: 0.16
Nodes (22): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+14 more)

### Community 126 - "provider-observation.ts"
Cohesion: 0.09
Nodes (37): nextAttemptAt(), az(), correlatedBuild(), consecutiveReadOnlyStops(), dueRetry(), leftToPerson, miss(), misses() (+29 more)

### Community 127 - "landed-fix.ts"
Cohesion: 0.27
Nodes (11): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion() (+3 more)

### Community 128 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+14 more)

### Community 129 - "projectPolicy"
Cohesion: 0.09
Nodes (29): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), publisherReviewEvidence() (+21 more)

### Community 130 - "release-marker-stop.ts"
Cohesion: 0.13
Nodes (23): Classification, attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+15 more)

### Community 131 - "projects.ts"
Cohesion: 0.06
Nodes (62): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), escaped() (+54 more)

### Community 132 - "display-check.ts"
Cohesion: 0.06
Nodes (73): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+65 more)

### Community 133 - "quota-writer-attribution.ts"
Cohesion: 0.14
Nodes (22): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+14 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+7 more)

### Community 137 - "writer-admission.ts"
Cohesion: 0.24
Nodes (23): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+15 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (31): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+23 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "sanitize"
Cohesion: 0.10
Nodes (36): AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+28 more)

### Community 142 - "useLiveTiming.ts"
Cohesion: 0.22
Nodes (14): LiveAnchor, AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming() (+6 more)

### Community 143 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 144 - "it-request.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 146 - "shared.ts"
Cohesion: 0.02
Nodes (234): draftStoppedByInvestigation(), isInvestigationClaim(), boardOnly(), DraftAdmission, draftRetryAdmission(), NOT_AT_TARGET, ref(), unsettledFor() (+226 more)

### Community 147 - "features.ts"
Cohesion: 0.11
Nodes (24): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureEvidenceRef, FeatureHandoff, FeatureHarnessAction (+16 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.19
Nodes (20): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+12 more)

### Community 150 - "vendor-issue-operator.ts"
Cohesion: 0.25
Nodes (14): hasMarker(), invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object(), ReadMode (+6 more)

### Community 151 - "bot-redo/ledger.ts"
Cohesion: 0.21
Nodes (21): MISSING_NATIVE_LINK, observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), currentMergeChecks(), publisherBase(), adoptionFor() (+13 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 153 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 154 - "trial-packet.ts"
Cohesion: 0.11
Nodes (23): ProofComment, QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision, BoundTrial (+15 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (25): fs, main(), parse(), path, repoRoot(), walk(), association(), auditedDigests() (+17 more)

### Community 157 - "edit-qualification.ts"
Cohesion: 0.40
Nodes (9): botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), SelectedWriter, PatchObservation, PatchSnapshot (+1 more)

### Community 158 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "scan.ts"
Cohesion: 0.33
Nodes (12): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, ExaminedPR, isRow(), maintenance() (+4 more)

### Community 161 - "history-budget.ts"
Cohesion: 0.10
Nodes (18): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+10 more)

### Community 162 - "proof-comment.ts"
Cohesion: 0.23
Nodes (18): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+10 more)

### Community 163 - "worker-runtime.ts"
Cohesion: 0.08
Nodes (29): candidateWorkspaceEnvironment(), LOCAL_BINDINGS, labels, toolActivity(), workerActivity(), boundCodexArguments(), boundCodexResult(), claudeArguments() (+21 more)

### Community 164 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 165 - "conversations/conversations.ts"
Cohesion: 0.05
Nodes (57): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+49 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "model-routes.ts"
Cohesion: 0.13
Nodes (18): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelOverrides, ModelRoute, qaPolicyRoute(), resolveModelRoute() (+10 more)

### Community 168 - "observe-prs.ts"
Cohesion: 0.18
Nodes (22): retireBotClosedPRs(), resumeProviderReviews(), observe(), checksReadAgain(), applyReviewWait(), executing(), readReviewWait(), ReviewWait (+14 more)

### Community 169 - "records.ts"
Cohesion: 0.20
Nodes (21): changeTeam(), id, patch, revision, text, maintainTeam(), reviewed, controlAt() (+13 more)

### Community 170 - "time-ledger.ts"
Cohesion: 0.18
Nodes (16): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, missedSinceVerified() (+8 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (33): substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+25 more)

### Community 172 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 173 - "cms-handoff/ledger.ts"
Cohesion: 0.11
Nodes (32): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+24 more)

### Community 174 - "Role"
Cohesion: 0.19
Nodes (16): narrowScope(), safePath(), proveRegression(), sourcePacket(), DeliverySlot, Contribution, Experience, Inquiry (+8 more)

### Community 175 - "work-results.ts"
Cohesion: 0.09
Nodes (41): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+33 more)

### Community 176 - "StageResult"
Cohesion: 0.05
Nodes (108): pendingQuotaBaseRecovery(), DECISION_KINDS, needsDecision(), admitTechnicalReviewPark(), reviewParkInstruction(), reviewParkSuperseded(), assertRecoveredImplementationApproach(), recordJobApproach() (+100 more)

### Community 177 - "goal-reviews.ts"
Cohesion: 0.18
Nodes (16): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+8 more)

### Community 178 - "spawn-command.ts"
Cohesion: 0.12
Nodes (22): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), probeProcessGroup(), GIT_NETWORK, LIVE_PROVIDERS (+14 more)

### Community 179 - "audit.ts"
Cohesion: 0.20
Nodes (17): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+9 more)

### Community 180 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (67): actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+59 more)

### Community 181 - "ControlStore"
Cohesion: 0.18
Nodes (5): DailyCTO, Briefing, saveReviewBriefing(), ControlStore, DailyCTOReport

### Community 182 - "scoped-reads.ts"
Cohesion: 0.24
Nodes (10): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+2 more)

### Community 183 - "service-plist.ts"
Cohesion: 0.10
Nodes (33): ROOT, BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare(), parts() (+25 more)

### Community 184 - "delivery-task.ts"
Cohesion: 0.22
Nodes (12): scratchInstructions(), APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), compactSteps(), suppliedReviewHistory() (+4 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "experience.ts"
Cohesion: 0.20
Nodes (21): directions, meetingBrief(), contradictedAssignments(), experiencePreview(), recall(), reconcileExperience(), specialties(), harperContext() (+13 more)

### Community 187 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "authorization.ts"
Cohesion: 0.29
Nodes (13): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), gitRead(), advanceProposal() (+5 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 192 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "offices.ts"
Cohesion: 0.08
Nodes (22): ConversationRetry, reconcileConversation(), QuestionNotifications, leadershipContext(), knowledgeEntries(), Clock, systemClock, DELIVERY_CONCURRENCY (+14 more)

### Community 195 - "index.ts"
Cohesion: 0.05
Nodes (61): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+53 more)

### Community 196 - "resume-control.ts"
Cohesion: 0.24
Nodes (9): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "turn.ts"
Cohesion: 0.25
Nodes (12): verifiedReferences(), acceptTurn(), Answer, assessor(), contribution, contributionFor(), finish(), role (+4 more)

### Community 199 - "DeploymentFence"
Cohesion: 0.30
Nodes (4): assertToken(), DeploymentFence, Action, DeploymentFenceRouteContext

### Community 200 - "intent.ts"
Cohesion: 0.12
Nodes (26): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+18 more)

### Community 201 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 202 - "continue-ownership-read.ts"
Cohesion: 0.18
Nodes (17): continueOwnershipRead(), expiredOwnershipRead(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate, readOwnershipCandidate() (+9 more)

### Community 203 - "ref_node_crypto"
Cohesion: 0.13
Nodes (16): packedConsumerPnpmRepair(), sha256(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic() (+8 more)

### Community 204 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 205 - "assignment-poll-interval.ts"
Cohesion: 0.26
Nodes (10): cleanupDue(), unsettledAlert(), IDLE_POLL_INTERVAL_MS, idleForPolling(), intakeWritePending(), nextPollDelay(), POLL_INTERVAL_MS, PollFacts (+2 more)

### Community 206 - "daily-cto.ts"
Cohesion: 0.23
Nodes (8): EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), FreshDailyResultSchema, SeenReports, WAITING, waitingReport()

### Community 207 - "recovery-ledger.ts"
Cohesion: 0.29
Nodes (9): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), nativeDeliveryResolved(), reconcileRecoveryLedger(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps() (+1 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 216 - "push-credentials.ts"
Cohesion: 0.32
Nodes (10): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+2 more)

### Community 218 - "daily-goal-coverage.ts"
Cohesion: 0.20
Nodes (9): dailyGoalCoverage(), repeats(), DailyCTOBriefing, DailyCTOResult, DailyCTOSummary, DailyGoalUpdate, GoalEvidenceRequest, GoalProgress (+1 more)

### Community 219 - "lifecycle/contract.ts"
Cohesion: 0.22
Nodes (12): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+4 more)

### Community 220 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 221 - "ref_node_os"
Cohesion: 0.09
Nodes (16): file, folder, logs, root, qualify(), verifySuccessorTag(), Fetch, NpmPublication (+8 more)

### Community 222 - "dependabot-tracker-timeline.ts"
Cohesion: 0.29
Nodes (9): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+1 more)

### Community 223 - "pr-conversation-comment.ts"
Cohesion: 0.31
Nodes (9): REBASE, rebaseArgs(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment() (+1 more)

### Community 224 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+1 more)

### Community 225 - "merge.ts"
Cohesion: 0.36
Nodes (6): inheritedOverrides, inspectionEnv, inspectionOverrides(), Selection, wikiMergeTree(), wikiOnly()

### Community 226 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 229 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 232 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `scheduled-work.ts`, `covered-alert/observe.ts`, `request.ts`, `metadata-admission.ts`, `coordination.ts`, `run-retrospective.ts`, `knowledge.ts`, `observed.ts`, `jira-stage.ts`, `file-lesson-issue.ts`, `decide-review.ts`, `store/effects.ts`, `retrospective-subject.ts`, `app-config.ts`, `blocker-followups.ts`, `handsOff`, `http/commands.ts`, `transition-readback.ts`, `github-delivery.ts`, `Engine`, `checkedProjectKey`, `judge-resumes.ts`, `cost-ledger.ts`, `deploy.ts`, `resume-arrivals.ts`, `admit-improvement.ts`, `Lesson`, `holdReason`, `agents.ts`, `ref_node_sqlite`, `controller-runtime.ts`, `ticket-stage-runner.ts`, `jira-azure/issue-publication.ts`, `state-parts.ts`, `ref_zod`, `incidents.ts`, `assignment-poll.ts`, `tracking-issue.ts`, `Offices`, `it-specialist.ts`, `identity-runtime.ts`, `config.ts`, `engine.ts`, `failed-native-archive.ts`, `conversations/slack.ts`, `checkpoint-completion.ts`, `assertDeliveryMayMutate`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `.emit`, `.transaction`, `ITDeskBlockers.tsx`, `process.ts`, `accessibility-sources.ts`, `own-work.ts`, `hours-history.ts`, `routing.ts`, `pre-tool-vendor-readback.ts`, `.getEffect`, `write-boundary.ts`, `brain-suggestion.ts`, `vendor-readback-action.ts`, `github.ts`, `route-activation.ts`, `control-store.ts`, `delivery-retry.ts`, `original-git.ts`, `readiness/failed-check-diagnosis.ts`, `indeterminate`, `poll-timings.ts`, `MaintenanceRun`, `enrollment-gate.ts`, `source-review-evidence.ts`, `supersedingDelivery`, `time-scope.ts`, `run-accounting.ts`, `draft-provenance.ts`, `workflow-log/capture.ts`, `pr-observation-graphql.ts`, `GitHubDelivery`, `redactEvidence`, `observe-github-merges.ts`, `jira-time.ts`, `HistoryRefusal`, `session-bridge.ts`, `assignment-prompt.ts`, `owned-artifact.ts`, `investigations/ledger.ts`, `sign-in-unpark.ts`, `provider-observation.ts`, `release-marker-stop.ts`, `promotion-pr.ts`, `writer-admission.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `sanitize`, `it-request.ts`, `bot-redo/ledger.ts`, `cms-handoff/capture.ts`, `history-budget.ts`, `proof-comment.ts`, `worker-runtime.ts`, `conversations/conversations.ts`, `records.ts`, `time-ledger.ts`, `cms-handoff/ledger.ts`, `Role`, `StageResult`, `goal-reviews.ts`, `incidents/routes.ts`, `scoped-reads.ts`, `delivery-task.ts`, `experience.ts`, `original-evidence.ts`, `authorization.ts`, `offices.ts`, `index.ts`, `resume-control.ts`, `turn.ts`, `intent.ts`, `continue-ownership-read.ts`, `ref_node_crypto`, `assignment-poll-interval.ts`, `recovery-ledger.ts`, `push-credentials.ts`, `dependabot-tracker-timeline.ts`, `pr-conversation-comment.ts`, `jira-attempts.ts`, `continue-access-only-plan.ts`, `SessionBridge`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06746031746031746 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `scheduled-work.ts`, `projectPolicy`, `covered-alert/observe.ts`, `release-marker-stop.ts`, `request.ts`, `metadata-admission.ts`, `coordination.ts`, `officeTime`, `run-retrospective.ts`, `writer-admission.ts`, `observed.ts`, `App.tsx`, `work.ts`, `decide-review.ts`, `retrospective-subject.ts`, `bot-redo/ledger.ts`, `handsOff`, `github-delivery.ts`, `read-inventory.ts`, `scan.ts`, `resume-arrivals.ts`, `proof-comment.ts`, `holdReason`, `agents.ts`, `conversations/conversations.ts`, `observe-prs.ts`, `ticket-stage-runner.ts`, `incidents.ts`, `assignment-poll.ts`, `StageResult`, `outbox.ts`, `it-specialist.ts`, `delivery-task.ts`, `github-check-selection.ts`, `original-evidence.ts`, `authorization.ts`, `assertDeliveryMayMutate`, `metadata-recheck-cards.ts`, `offices.ts`, `.transaction`, `routing.ts`, `assignment-poll-interval.ts`, `.getEffect`, `delivery-retry.ts`, `original-git.ts`, `readiness/failed-check-diagnosis.ts`, `MaintenanceRun`, `enrollment-gate.ts`, `merge.ts`, `draft-provenance.ts`, `workflow-log/capture.ts`, `GitHubDelivery`, `observe-github-merges.ts`, `call-scope.ts`, `recovery-read-scope.ts`, `owned-artifact.ts`, `sign-in-unpark.ts`, `landed-fix.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11378353376503238 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `covered-alert/observe.ts`, `display-check.ts`, `coordination.ts`, `maintenance/maintenance.ts`, `sanitize`, `file-lesson-issue.ts`, `shared.ts`, `store/effects.ts`, `cms-handoff/capture.ts`, `http/commands.ts`, `transition-readback.ts`, `github-delivery.ts`, `Engine`, `checkedProjectKey`, `wiki-check.ts`, `cost-ledger.ts`, `read-inventory.ts`, `deploy.ts`, `worker-runtime.ts`, `Lesson`, `holdReason`, `agents.ts`, `ref_node_sqlite`, `controller-runtime.ts`, `ticket-stage-runner.ts`, `jira-azure/issue-publication.ts`, `time-ledger.ts`, `ref_zod`, `cms-handoff/ledger.ts`, `Role`, `deploy-command.ts`, `incidents/routes.ts`, `identity-runtime.ts`, `service-plist.ts`, `engine.ts`, `failed-native-archive.ts`, `conversations/slack.ts`, `authorization.ts`, `assertDeliveryMayMutate`, `checkpoint-completion.ts`, `.emit`, `index.ts`, `resume-control.ts`, `offices.ts`, `accessibility-sources.ts`, `intent.ts`, `hours-history.ts`, `continue-ownership-read.ts`, `ref_node_crypto`, `routing.ts`, `pre-tool-vendor-readback.ts`, `.getEffect`, `brain-suggestion.ts`, `salvage-worktree.ts`, `github.ts`, `original-git.ts`, `move-aside.ts`, `source-scan-archive.ts`, `poll-timings.ts`, `MaintenanceRun`, `service-health.ts`, `pr-conversation-comment.ts`, `source-review-evidence.ts`, `continue-access-only-plan.ts`, `SessionBridge`, `GitHubDelivery`, `redactEvidence`, `call-scope.ts`, `jira-time.ts`, `session-bridge.ts`, `provider-observation.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `covered-alert/observe.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.030589423562513526 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05712752089563684 - nodes in this community are weakly interconnected._