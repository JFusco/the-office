# Graph Report - the-office  (2026-12-25)

## Corpus Check
- 2013 files · ~909,393 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11094 nodes · 52222 edges · 235 communities (227 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1508 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ed9612c3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- run-retrospective.ts
- ticket-stage-runner.ts
- sanitize
- trial-pr-edit.ts
- metadata-admission.ts
- StageResult
- index.tsx
- write-boundary.ts
- requests.ts
- store.ts
- holdReason
- officeTime
- call-scope.ts
- activeEffectId
- OfficeSnapshot
- handsOff
- assignment-poll.ts
- agents.ts
- decide-review.ts
- github-context.ts
- worker-completion.ts
- linked-pickup.ts
- resume-arrivals.ts
- metadata-recheck-cards.ts
- jiraBinding
- MapView.tsx
- incidents/routes.ts
- App.tsx
- owned-artifact.ts
- ref_node_sqlite
- Effects
- process.ts
- read-inventory.ts
- judge-resumes.ts
- review-dependencies.ts
- board-preflight.ts
- github.ts
- stopped-record.ts
- conversations/conversations.ts
- unpublished-candidate.ts
- bot-redo/request.ts
- DrawerTopic.tsx
- delivery-retry.ts
- goal-reviews.ts
- TicketJob
- accept-stage-result.ts
- OfficeScene.tsx
- projects.ts
- display-check.ts
- ref_node_crypto
- conversations/slack.ts
- observed.ts
- credential-spans.ts
- ServiceHealthPanel.tsx
- owner-merged-stopped.ts
- dependency-bots/adopt.ts
- workKey
- retrospective-subject.ts
- recovery-read-scope.ts
- Ticket
- scheduled-captures.ts
- EffectIntent
- pre-tool-command-inventory.py
- azure.ts
- ref_node_util
- HistoryRefusal
- incidents.ts
- OfficeScene.tsx
- ref_zod
- cms-handoff/capture.ts
- .emit
- stale-base-update.ts
- report-evidence.ts
- read-only-stop.ts
- jira-time.ts
- covered-alert/observe.ts
- blocker-followups.ts
- source-review-evidence.ts
- archive-plan.cjs
- Offices
- .getEffect
- Outbox.tsx
- failed-native-archive.ts
- source-comparison-packet.ts
- telemetry/subscription/boundary.ts
- scheduled-work.ts
- TelemetryPanel.tsx
- MaintenanceRun
- closeout-recovery.ts
- features.ts
- checkedProjectKey
- investigations/ledger.ts
- maintenance/maintenance.ts
- hours-history.ts
- CommandFailure
- remove-candidate.ts
- work-results.ts
- service-ticks.ts
- restart-writer.ts
- sign-in-unpark.ts
- command-registry.ts
- marker-correction-task.ts
- ref_node_path
- PeoplePanel.tsx
- coordination-pump.ts
- commit-object.ts
- promotion-pr.ts
- .transaction
- Store
- source-scan-archive.ts
- spawn-command.ts
- routing.cjs
- github-calls.ts
- original-git.ts
- on-merge-sync.cjs
- jira-reads.ts
- audit-plan-candidates.cjs
- admit.ts
- tracking-issue.ts
- projectPolicy
- backlog-status.ts
- cms-source-coverage.ts
- it-specialist.ts
- ref_zod
- outbox-items.ts
- merge-wiki-sync.cjs
- hasUncertainEffects
- index.ts
- ref_node_child_process
- retired-completion.ts
- snapshot-stores.ts
- deploy-command.ts
- telemetry.ts
- observe-github-merges.ts
- service-health.ts
- harness-baseline.ts
- session-context-file.ts
- time-scope.ts
- cost-ledger.ts
- model-launches/inventory.ts
- session-context-client.ts
- goal-reporting.ts
- action-facts.ts
- link-draft-issue.ts
- display-check.ts
- session-bridge.ts
- routing.cjs
- exercise.cjs
- readable-jira-comment.ts
- provider-observation.ts
- workflow-log/capture.ts
- poll-timings.ts
- assignment-prompt.ts
- wiki-graph.cjs
- indeterminate
- session-scope.ts
- recorded-gh-command.ts
- dependencies.ts
- rejected-draft-push.ts
- coordination.ts
- vendor-handoff.ts
- session-context-file.ts
- useOfficePreferences.ts
- recorded-gh-command.ts
- session-scope.ts
- DeploymentFence
- reconcile-merges.cjs
- jira-attempts.ts
- pnpm-age-violation.ts
- JiraIssuePublisher
- push-credentials.ts
- source-review-boundary.ts
- validTicket
- installation-token.ts
- .getEffect
- reconcile-merges.cjs
- route-activation.ts
- QuestionStepper.tsx
- track-alerts.ts
- security.ts
- unsent-time.ts
- detail-html.cjs
- trial-packet.ts
- retired-links.cjs
- github.ts
- validate_pr_body.cjs
- excerpts.ts
- validate_pr_body.cjs
- launch-profile.ts
- claude-session-inventory.ts
- session-coverage.ts
- on-merge-sync.cjs
- ControlStore
- serve-graph.cjs
- validate_wiki_pr_body.cjs
- cto-collector.ts
- unit-test-scope.mjs
- reuse-quality.mjs
- restoreInPlace
- session-snapshot-cleanup.ts
- contracts/write-identity.ts
- RecoveryReadEvidence
- StageResult
- qa-plan-retry.ts
- slack-supersession.ts
- plans.cjs
- acl_record
- qa-case-attestation.ts
- qa-plan-retry.ts
- slack-supersession.ts
- qa-plan-continuation.ts
- resolve-recipient.ts
- readiness/failed-check-diagnosis.ts
- ref_node_child_process
- proof-comment.ts
- app-config.ts
- common.cjs
- daily-cto.ts
- control-store.ts
- call-ledger.ts
- resume-control.ts
- historical-link-edit.ts
- scoped-reads.ts
- cto-conversations.ts
- provider-email.ts
- lesson-digest.ts
- failed-native-provider.ts
- connectWith
- compare-handoffs.ts
- server/cli.ts
- incident-command.ts
- save-report.ts
- windowFor
- JiraWorklogTransport
- bounded-session-refresh.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 775 edges
2. `TicketJob` - 465 edges
3. `digest()` - 401 edges
4. `GitHubDelivery` - 250 edges
5. `command()` - 219 edges
6. `holdReason()` - 200 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 166 edges
9. `StageResult` - 158 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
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
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (235 total, 8 thin omitted)

### Community 0 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (121): bindLegacyRetries(), LEGACY_LIMIT, Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger (+113 more)

### Community 1 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (67): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), reroute(), stageNeeded(), approachFingerprint(), enqueueRepairDiagnosis() (+59 more)

### Community 2 - "sanitize"
Cohesion: 0.07
Nodes (86): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+78 more)

### Community 3 - "trial-pr-edit.ts"
Cohesion: 0.11
Nodes (48): bindEditPacket(), editPatchTarget(), editPreState(), assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork() (+40 more)

### Community 4 - "metadata-admission.ts"
Cohesion: 0.04
Nodes (150): retryRead(), reviewedDescription(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite() (+142 more)

### Community 5 - "StageResult"
Cohesion: 0.05
Nodes (113): reviewedImplementer(), DECISION_KINDS, needsDecision(), assertRecoveredImplementationApproach(), recordApproach(), recordJobApproach(), unresolvedVerification(), quotaWriterReview() (+105 more)

### Community 6 - "index.tsx"
Cohesion: 0.05
Nodes (87): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply() (+79 more)

### Community 7 - "write-boundary.ts"
Cohesion: 0.08
Nodes (47): GitHubAppConfig, appCredential(), operatorRollbackCredential(), githubIdentity(), GitHubIdentityRuntime, appSelected(), discoveredAuthor(), discoveryAuthors() (+39 more)

### Community 8 - "requests.ts"
Cohesion: 0.05
Nodes (116): checkAdoption(), completedPreparation(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash (+108 more)

### Community 9 - "store.ts"
Cohesion: 0.06
Nodes (57): historicalPrLink(), validDraftBody(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches() (+49 more)

### Community 10 - "holdReason"
Cohesion: 0.04
Nodes (100): BasePreflightBoardRetry, BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), dependabotReviewGuidance(), resumeProviderReviews(), nextJobStage() (+92 more)

### Community 11 - "officeTime"
Cohesion: 0.06
Nodes (91): GoalProgress, clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime() (+83 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.07
Nodes (51): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+43 more)

### Community 13 - "activeEffectId"
Cohesion: 0.05
Nodes (140): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), LaneOperation, laneWrite(), moveCardOnce() (+132 more)

### Community 14 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (100): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+92 more)

### Community 15 - "handsOff"
Cohesion: 0.09
Nodes (56): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext (+48 more)

### Community 16 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (48): cleanupDue(), retryCandidateCleanup(), BACKLOG_PROMOTION, promotionEffects(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED (+40 more)

### Community 17 - "agents.ts"
Cohesion: 0.05
Nodes (53): ConversationResultSchema, ReplySchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP (+45 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (81): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+73 more)

### Community 19 - "github-context.ts"
Cohesion: 0.09
Nodes (32): cleanupDeliveryScratch(), scratchInstructions(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+24 more)

### Community 20 - "worker-completion.ts"
Cohesion: 0.09
Nodes (35): isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), read(), decode(), Native (+27 more)

### Community 21 - "linked-pickup.ts"
Cohesion: 0.10
Nodes (40): deliveryIntakeBlocker(), intakeControls(), appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues() (+32 more)

### Community 22 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (59): ReleasedBy, canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+51 more)

### Community 23 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (103): admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup() (+95 more)

### Community 24 - "jiraBinding"
Cohesion: 0.06
Nodes (54): packedConsumerPnpmRepair(), sha256(), assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence() (+46 more)

### Community 25 - "MapView.tsx"
Cohesion: 0.05
Nodes (74): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), ApprovalPreview() (+66 more)

### Community 26 - "incidents/routes.ts"
Cohesion: 0.09
Nodes (40): planningOwner(), inHistoryOf(), activeDisplayRepair(), regression(), FixIdentity, onMain(), PULL, readFix() (+32 more)

### Community 27 - "App.tsx"
Cohesion: 0.06
Nodes (52): outboxSummary(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), keyOf(), LessonReviewProvider() (+44 more)

### Community 28 - "owned-artifact.ts"
Cohesion: 0.07
Nodes (52): BoundedRead, done(), readBoundedNoFollow(), attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+44 more)

### Community 29 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (65): privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+57 more)

### Community 30 - "Effects"
Cohesion: 0.11
Nodes (40): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition() (+32 more)

### Community 31 - "process.ts"
Cohesion: 0.07
Nodes (53): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+45 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.05
Nodes (80): project, [projectId, jobId, ...extra], Body, DeploymentFenceState, fenceTokenDigest(), projectData(), StoreDatabase, ControllerEffects (+72 more)

### Community 33 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (54): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, boundaryCrossed(), Crossing (+46 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.08
Nodes (57): INVENTORY_FILE, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+49 more)

### Community 35 - "board-preflight.ts"
Cohesion: 0.08
Nodes (71): basePreflightLane(), resumeBasePreflightBoard(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), hasLaneEffect() (+63 more)

### Community 36 - "github.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.09
Nodes (39): capabilityBlockedReviews(), latestReviews(), restartStoppedWriters(), unchangedSinceAccepted(), expectedWait(), StopFacts, LANES, failureOutranks() (+31 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (49): assertConversationReadback(), Conversations, consultDeliveryTeam(), DiscussionHelp, Result, validateDiscussionHelp(), finishLegacyItReadback(), pumpIT() (+41 more)

### Community 39 - "unpublished-candidate.ts"
Cohesion: 0.16
Nodes (17): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), Execute (+9 more)

### Community 40 - "bot-redo/request.ts"
Cohesion: 0.06
Nodes (89): accountedWrite(), publishedHead(), sha(), outstandingBodyEdit(), botAccount(), LABEL, readBotClosure(), retirable() (+81 more)

### Community 41 - "DrawerTopic.tsx"
Cohesion: 0.05
Nodes (58): createConversationDrafts(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point (+50 more)

### Community 42 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (63): decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+55 more)

### Community 43 - "goal-reviews.ts"
Cohesion: 0.15
Nodes (20): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+12 more)

### Community 44 - "TicketJob"
Cohesion: 0.04
Nodes (98): originalBoardWrite(), settleOriginalBoard(), ProjectProgress, removeAdoptedClone(), file, run, runs, safeComparison() (+90 more)

### Community 45 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (89): currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding() (+81 more)

### Community 46 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (67): labels, displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+59 more)

### Community 47 - "projects.ts"
Cohesion: 0.07
Nodes (48): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+40 more)

### Community 48 - "display-check.ts"
Cohesion: 0.09
Nodes (50): actionFacts(), displayDescendant(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+42 more)

### Community 49 - "ref_node_crypto"
Cohesion: 0.11
Nodes (60): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), planningContext() (+52 more)

### Community 50 - "conversations/slack.ts"
Cohesion: 0.07
Nodes (33): channelNoticeAuthorized(), comparableSlackText(), labelIsUrl(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), coherentSendReceipt() (+25 more)

### Community 51 - "observed.ts"
Cohesion: 0.05
Nodes (96): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+88 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 53 - "ServiceHealthPanel.tsx"
Cohesion: 0.11
Nodes (27): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), nativeDeliveryResolved(), DailyCTOSummary, deskBlockerSummary() (+19 more)

### Community 54 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 55 - "dependency-bots/adopt.ts"
Cohesion: 0.12
Nodes (30): closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane(), openDependabotPulls(), adoptDependencyBot() (+22 more)

### Community 56 - "workKey"
Cohesion: 0.05
Nodes (86): ctoInputIdentityMatches(), ctoInputRecovered(), partialLocalCleanupCandidate(), continuationNativeReview(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence() (+78 more)

### Community 57 - "retrospective-subject.ts"
Cohesion: 0.05
Nodes (69): knowledgeActivity(), knowledgeActivityPage(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap() (+61 more)

### Community 58 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (46): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+38 more)

### Community 59 - "Ticket"
Cohesion: 0.05
Nodes (56): carriedNotRepeated(), changeScopeNote(), Scoped, implementationWorkerContext(), JiraOperations, jiraReconcilePrompt(), jiraStagePrompt(), resolvedDecisionNote() (+48 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (63): automaticPickupStatus(), createFeature(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertEnrollable(), bindFeature(), enrolled() (+55 more)

### Community 61 - "EffectIntent"
Cohesion: 0.07
Nodes (46): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign, Board (+38 more)

### Community 62 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 63 - "azure.ts"
Cohesion: 0.10
Nodes (32): archiveOldReports(), RETAINED_REPORTS, AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+24 more)

### Community 64 - "ref_node_util"
Cohesion: 0.06
Nodes (72): readBoundRecovery(), readBoundResult(), inspect(), assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), recoverCompletedQuota(), assessDeliveryAuthority() (+64 more)

### Community 65 - "HistoryRefusal"
Cohesion: 0.07
Nodes (59): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+51 more)

### Community 66 - "incidents.ts"
Cohesion: 0.08
Nodes (55): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), digest(), fingerprint() (+47 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.10
Nodes (50): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, hash() (+42 more)

### Community 68 - "ref_zod"
Cohesion: 0.10
Nodes (42): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+34 more)

### Community 69 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (61): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+53 more)

### Community 70 - ".emit"
Cohesion: 0.05
Nodes (67): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+59 more)

### Community 71 - "stale-base-update.ts"
Cohesion: 0.08
Nodes (60): inheritedOverrides, inspectionEnv, inspectionOverrides(), namedRepairIds(), retiredStageClaim(), intent(), Pull, verifyConflictTarget() (+52 more)

### Community 72 - "report-evidence.ts"
Cohesion: 0.15
Nodes (22): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+14 more)

### Community 73 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (34): nextAttemptAt(), classifyStop(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopReason() (+26 more)

### Community 74 - "jira-time.ts"
Cohesion: 0.15
Nodes (32): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+24 more)

### Community 75 - "covered-alert/observe.ts"
Cohesion: 0.13
Nodes (36): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), closure(), comment() (+28 more)

### Community 76 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+47 more)

### Community 77 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (85): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected() (+77 more)

### Community 78 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 79 - "Offices"
Cohesion: 0.11
Nodes (6): connectInitiative(), CommittedBrain, InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 80 - ".getEffect"
Cohesion: 0.12
Nodes (34): settleNotLanded(), findComment(), LiveIssue, readIssue(), commentDecision(), commentRefused(), decisionComment(), effectFields() (+26 more)

### Community 81 - "Outbox.tsx"
Cohesion: 0.07
Nodes (67): checkpointWorkHistory(), Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, isLessonDecision(), outboxStop(), groups (+59 more)

### Community 82 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (41): nativeRecoveryAuthority(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold, inventory(), priorCase() (+33 more)

### Community 83 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 84 - "telemetry/subscription/boundary.ts"
Cohesion: 0.06
Nodes (52): examples(), rehearsal(), replayTime, trace(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES (+44 more)

### Community 85 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (55): conversationResolved(), decisionHistory(), readOnlyHistory(), settledSlackReadback(), slackRequestSettled(), vendorReadbackConversationHistory(), gateRegisteredDelivery(), deliverySlot() (+47 more)

### Community 86 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (36): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+28 more)

### Community 87 - "MaintenanceRun"
Cohesion: 0.07
Nodes (59): MessageInput, currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, projectOutbox() (+51 more)

### Community 88 - "closeout-recovery.ts"
Cohesion: 0.07
Nodes (59): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), assessOriginal() (+51 more)

### Community 89 - "features.ts"
Cohesion: 0.10
Nodes (38): currentApproval(), featureGate(), predecessorComplete(), normalizeRound(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+30 more)

### Community 90 - "checkedProjectKey"
Cohesion: 0.06
Nodes (84): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+76 more)

### Community 91 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (59): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationEvidence(), investigationEvidenceDigests() (+51 more)

### Community 92 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (48): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+40 more)

### Community 93 - "hours-history.ts"
Cohesion: 0.16
Nodes (24): OPERATOR_LOGIN, withWriteCredential(), Finding, spentHours(), ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection() (+16 more)

### Community 94 - "CommandFailure"
Cohesion: 0.09
Nodes (27): validModelSetting(), accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+19 more)

### Community 95 - "remove-candidate.ts"
Cohesion: 0.04
Nodes (87): initialBacklog(), initialManualStart(), recordCandidateCleanup(), checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute (+79 more)

### Community 96 - "work-results.ts"
Cohesion: 0.12
Nodes (19): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+11 more)

### Community 97 - "service-ticks.ts"
Cohesion: 0.09
Nodes (37): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+29 more)

### Community 98 - "restart-writer.ts"
Cohesion: 0.11
Nodes (38): quotaEffects(), readQuotaEffects(), expiredRefusal(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts() (+30 more)

### Community 99 - "sign-in-unpark.ts"
Cohesion: 0.16
Nodes (22): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+14 more)

### Community 100 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 101 - "marker-correction-task.ts"
Cohesion: 0.08
Nodes (52): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+44 more)

### Community 102 - "ref_node_path"
Cohesion: 0.04
Nodes (85): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), GITHUB_ISSUE_SKILL, Hash, names, prepareMaintenanceReadback(), Receipt, Text (+77 more)

### Community 103 - "PeoplePanel.tsx"
Cohesion: 0.07
Nodes (58): OwnerStepItem, TeamView, OwnerSteps, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId (+50 more)

### Community 104 - "coordination-pump.ts"
Cohesion: 0.11
Nodes (42): MergeNotifications, ATTEMPT_DELAYS_MS, pendingCoveredBinding(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence() (+34 more)

### Community 105 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), verifyReword() (+1 more)

### Community 106 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 107 - ".transaction"
Cohesion: 0.14
Nodes (15): helperTelemetry(), helperInstallation(), observeHelperGroups(), stopHelperGroups(), FeatureReviewRunner, stopReview(), dispatchExposure(), reconcileStoppingClaims() (+7 more)

### Community 108 - "Store"
Cohesion: 0.03
Nodes (38): ConversationRetry, reconcileConversation(), GitHubFeaturePublisher, JiraFeaturePublisher, gateFeatureWork(), bound, service, ResumeProject (+30 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (20): CaptureRecipient, cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+12 more)

### Community 110 - "spawn-command.ts"
Cohesion: 0.10
Nodes (25): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+17 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 112 - "github-calls.ts"
Cohesion: 0.07
Nodes (22): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential (+14 more)

### Community 113 - "original-git.ts"
Cohesion: 0.13
Nodes (39): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, publicationRefs(), pullRequestObservation(), hasCommit() (+31 more)

### Community 114 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 115 - "jira-reads.ts"
Cohesion: 0.09
Nodes (38): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), jiraIntakePrompt() (+30 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.06
Nodes (52): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), learningSignals(), expireLessons(), expiring() (+44 more)

### Community 117 - "admit.ts"
Cohesion: 0.08
Nodes (45): controller, messages, account(), codexRevision(), emailAddress, expiration(), admit(), active() (+37 more)

### Community 118 - "tracking-issue.ts"
Cohesion: 0.15
Nodes (28): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), knownDependabotTracker(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor() (+20 more)

### Community 119 - "projectPolicy"
Cohesion: 0.10
Nodes (33): ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait(), Read (+25 more)

### Community 120 - "backlog-status.ts"
Cohesion: 0.22
Nodes (10): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), Field, issueBoardValue(), Option, Project, projectOwnerQuery() (+2 more)

### Community 121 - "cms-source-coverage.ts"
Cohesion: 0.20
Nodes (14): CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance() (+6 more)

### Community 122 - "it-specialist.ts"
Cohesion: 0.16
Nodes (18): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery() (+10 more)

### Community 123 - "ref_zod"
Cohesion: 0.13
Nodes (22): Fetch, NpmPublication, statementSchema, azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema (+14 more)

### Community 124 - "outbox-items.ts"
Cohesion: 0.17
Nodes (22): boundedEvidence(), normalizeCause(), IncidentCollector, COLLECTORS, SOURCE_OF, improvements(), itInvestigations(), itRecoveries() (+14 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 126 - "hasUncertainEffects"
Cohesion: 0.17
Nodes (22): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+14 more)

### Community 127 - "index.ts"
Cohesion: 0.06
Nodes (50): alertScanHealth(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+42 more)

### Community 128 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 129 - "retired-completion.ts"
Cohesion: 0.12
Nodes (21): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp() (+13 more)

### Community 130 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 131 - "deploy-command.ts"
Cohesion: 0.07
Nodes (50): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+42 more)

### Community 132 - "telemetry.ts"
Cohesion: 0.10
Nodes (26): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+18 more)

### Community 133 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 134 - "service-health.ts"
Cohesion: 0.10
Nodes (26): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), PROJECT_BINDINGS (+18 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.08
Nodes (45): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+37 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 137 - "time-scope.ts"
Cohesion: 0.18
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+15 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.13
Nodes (33): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+25 more)

### Community 139 - "model-launches/inventory.ts"
Cohesion: 0.11
Nodes (24): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+16 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 141 - "goal-reporting.ts"
Cohesion: 0.17
Nodes (20): githubPRDescription(), answersGoalEvidenceRequest(), azureGoalFacts(), azurePRDescription(), boundedEvidence(), collectAzureGoalDocuments(), EvidenceStore, GOAL_EVIDENCE_LIMITS (+12 more)

### Community 142 - "action-facts.ts"
Cohesion: 0.10
Nodes (26): ActionFact, ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+18 more)

### Community 143 - "link-draft-issue.ts"
Cohesion: 0.14
Nodes (25): CARD_STATUS_QUERY, publishedClosingIssues(), commentAuthor(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), assertExistingPublication() (+17 more)

### Community 144 - "display-check.ts"
Cohesion: 0.09
Nodes (27): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+19 more)

### Community 145 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 146 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 148 - "readable-jira-comment.ts"
Cohesion: 0.12
Nodes (26): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+18 more)

### Community 149 - "provider-observation.ts"
Cohesion: 0.14
Nodes (25): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+17 more)

### Community 150 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (29): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+21 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 152 - "assignment-prompt.ts"
Cohesion: 0.11
Nodes (23): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+15 more)

### Community 153 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 154 - "indeterminate"
Cohesion: 0.08
Nodes (45): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+37 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.09
Nodes (26): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+18 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 157 - "dependencies.ts"
Cohesion: 0.10
Nodes (38): coveredAuthority(), deliveryAdmission(), assertRefusalBinding(), assertRefusalInputs(), candidateMatches(), Refusal, compatible(), dependencyCompletionKey() (+30 more)

### Community 158 - "rejected-draft-push.ts"
Cohesion: 0.12
Nodes (25): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+17 more)

### Community 159 - "coordination.ts"
Cohesion: 0.06
Nodes (28): savePickup(), enumerateIntakeList(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows(), ingest() (+20 more)

### Community 160 - "vendor-handoff.ts"
Cohesion: 0.15
Nodes (19): closingPull(), assignProducedIssue(), ProducedIssue, Result, Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate() (+11 more)

### Community 161 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 162 - "useOfficePreferences.ts"
Cohesion: 0.06
Nodes (28): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, releaseSoundEvents, themeColor (+20 more)

### Community 163 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 164 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 165 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 167 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (26): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+18 more)

### Community 168 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 169 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 170 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 171 - "source-review-boundary.ts"
Cohesion: 0.13
Nodes (25): sourceGap, readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract() (+17 more)

### Community 172 - "validTicket"
Cohesion: 0.26
Nodes (13): CostEntry, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 173 - "installation-token.ts"
Cohesion: 0.12
Nodes (20): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+12 more)

### Community 174 - ".getEffect"
Cohesion: 0.47
Nodes (3): GitHubOperations, closeNativeRefresh(), fingerprint()

### Community 175 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 176 - "route-activation.ts"
Cohesion: 0.14
Nodes (23): ActiveEntry, RollbackEntry, RouteEntry, prEditProofRefusal(), appHistory(), bindingMatches(), configuredBinding(), held() (+15 more)

### Community 177 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 178 - "track-alerts.ts"
Cohesion: 0.15
Nodes (21): AlertContext, Attempt, beginAlertScan(), History, observations, Phase, ALERT_SCAN_INTERVAL_MS, alertScanDue() (+13 more)

### Community 179 - "security.ts"
Cohesion: 0.13
Nodes (16): redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, isJsonText() (+8 more)

### Community 180 - "unsent-time.ts"
Cohesion: 0.17
Nodes (16): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, missedSinceVerified(), Readback (+8 more)

### Community 181 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 182 - "trial-packet.ts"
Cohesion: 0.11
Nodes (23): ProofComment, QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision, BoundTrial (+15 more)

### Community 183 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 184 - "github.ts"
Cohesion: 0.09
Nodes (30): withGitHubOperation(), checkProvenance(), carry(), GitHubMonitor, ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues() (+22 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 186 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "launch-profile.ts"
Cohesion: 0.24
Nodes (10): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, config(), ghLaunchProfile(), verify(), image() (+2 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 191 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 192 - "ControlStore"
Cohesion: 0.19
Nodes (5): DailyCTO, Briefing, saveReviewBriefing(), ControlStore, DailyCTOReport

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "cto-collector.ts"
Cohesion: 0.17
Nodes (18): collectCTOFacts(), dailyGoalCoverage(), repeats(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+10 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 198 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 199 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 200 - "contracts/write-identity.ts"
Cohesion: 0.24
Nodes (15): CommentReceipt, botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), AppTrialResult, nextStep() (+7 more)

### Community 202 - "StageResult"
Cohesion: 0.12
Nodes (18): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact(), Ownership, rawHash(), recoverDiscovery() (+10 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 205 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 211 - "resolve-recipient.ts"
Cohesion: 0.21
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 212 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.24
Nodes (15): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), checkLogLimit, retainedCheckLog(), readWorkflowBinary() (+7 more)

### Community 213 - "ref_node_child_process"
Cohesion: 0.13
Nodes (10): file, folder, logs, root, { basename }, result, { spawnSync }, { execFileSync } (+2 more)

### Community 214 - "proof-comment.ts"
Cohesion: 0.33
Nodes (14): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+6 more)

### Community 215 - "app-config.ts"
Cohesion: 0.30
Nodes (15): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+7 more)

### Community 216 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 217 - "daily-cto.ts"
Cohesion: 0.21
Nodes (9): EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), DailyResultSchema, FreshDailyResultSchema, SeenReports, WAITING (+1 more)

### Community 218 - "control-store.ts"
Cohesion: 0.23
Nodes (7): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot()

### Community 219 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 220 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 221 - "historical-link-edit.ts"
Cohesion: 0.18
Nodes (10): account, answer, Binding, edit, event, historicalLinkEdit(), id, oid (+2 more)

### Community 222 - "scoped-reads.ts"
Cohesion: 0.26
Nodes (9): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+1 more)

### Community 223 - "cto-conversations.ts"
Cohesion: 0.29
Nodes (6): GoalChangeSchema, pumpCTO(), queueCTOHandoff(), saveGoals(), GoalInput, queueGoalNotice()

### Community 224 - "provider-email.ts"
Cohesion: 0.24
Nodes (9): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+1 more)

### Community 225 - "lesson-digest.ts"
Cohesion: 0.31
Nodes (8): knowledgeOutbox(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST, LessonDecision, PARTS, pendingLessonDecisions()

### Community 226 - "failed-native-provider.ts"
Cohesion: 0.36
Nodes (8): dailyCheckpointRoute(), Project, projectById(), checkout(), page(), positive(), sha(), verifyFailedCatalog()

### Community 227 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 228 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 230 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 231 - "save-report.ts"
Cohesion: 0.60
Nodes (5): contained(), officeReport(), parsed(), saveQAReport(), settled()

### Community 232 - "windowFor"
Cohesion: 0.60
Nodes (5): windowFor(), date(), index(), invalid(), take()

### Community 234 - "bounded-session-refresh.ts"
Cohesion: 0.50
Nodes (4): refreshUntilComplete(), refreshWithin(), SESSION_COMPLETE_WAIT, SESSION_READ_WAIT

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `run-retrospective.ts`, `ticket-stage-runner.ts`, `sanitize`, `trial-pr-edit.ts`, `metadata-admission.ts`, `StageResult`, `write-boundary.ts`, `requests.ts`, `store.ts`, `holdReason`, `activeEffectId`, `OfficeSnapshot`, `handsOff`, `assignment-poll.ts`, `agents.ts`, `decide-review.ts`, `github-context.ts`, `worker-completion.ts`, `linked-pickup.ts`, `resume-arrivals.ts`, `metadata-recheck-cards.ts`, `jiraBinding`, `incidents/routes.ts`, `owned-artifact.ts`, `ref_node_sqlite`, `Effects`, `process.ts`, `read-inventory.ts`, `judge-resumes.ts`, `board-preflight.ts`, `github.ts`, `stopped-record.ts`, `conversations/conversations.ts`, `unpublished-candidate.ts`, `bot-redo/request.ts`, `delivery-retry.ts`, `goal-reviews.ts`, `TicketJob`, `accept-stage-result.ts`, `projects.ts`, `display-check.ts`, `ref_node_crypto`, `conversations/slack.ts`, `observed.ts`, `ServiceHealthPanel.tsx`, `owner-merged-stopped.ts`, `dependency-bots/adopt.ts`, `workKey`, `retrospective-subject.ts`, `Ticket`, `scheduled-captures.ts`, `EffectIntent`, `azure.ts`, `ref_node_util`, `HistoryRefusal`, `cms-handoff/capture.ts`, `.emit`, `stale-base-update.ts`, `read-only-stop.ts`, `jira-time.ts`, `covered-alert/observe.ts`, `blocker-followups.ts`, `source-review-evidence.ts`, `Offices`, `.getEffect`, `failed-native-archive.ts`, `source-comparison-packet.ts`, `scheduled-work.ts`, `MaintenanceRun`, `closeout-recovery.ts`, `features.ts`, `checkedProjectKey`, `investigations/ledger.ts`, `maintenance/maintenance.ts`, `hours-history.ts`, `CommandFailure`, `remove-candidate.ts`, `service-ticks.ts`, `restart-writer.ts`, `sign-in-unpark.ts`, `marker-correction-task.ts`, `ref_node_path`, `coordination-pump.ts`, `promotion-pr.ts`, `.transaction`, `original-git.ts`, `jira-reads.ts`, `audit-plan-candidates.cjs`, `tracking-issue.ts`, `projectPolicy`, `backlog-status.ts`, `it-specialist.ts`, `hasUncertainEffects`, `index.ts`, `retired-completion.ts`, `observe-github-merges.ts`, `session-context-file.ts`, `time-scope.ts`, `cost-ledger.ts`, `goal-reporting.ts`, `action-facts.ts`, `link-draft-issue.ts`, `session-bridge.ts`, `readable-jira-comment.ts`, `provider-observation.ts`, `workflow-log/capture.ts`, `assignment-prompt.ts`, `indeterminate`, `dependencies.ts`, `rejected-draft-push.ts`, `coordination.ts`, `vendor-handoff.ts`, `jira-attempts.ts`, `push-credentials.ts`, `source-review-boundary.ts`, `route-activation.ts`, `track-alerts.ts`, `unsent-time.ts`, `github.ts`, `cto-collector.ts`, `StageResult`, `readiness/failed-check-diagnosis.ts`, `proof-comment.ts`, `control-store.ts`, `historical-link-edit.ts`, `scoped-reads.ts`, `cto-conversations.ts`, `failed-native-provider.ts`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `run-retrospective.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04934571970832085 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `run-retrospective.ts`, `sanitize`, `metadata-admission.ts`, `observe-github-merges.ts`, `StageResult`, `requests.ts`, `store.ts`, `holdReason`, `officeTime`, `call-scope.ts`, `activeEffectId`, `OfficeSnapshot`, `handsOff`, `assignment-poll.ts`, `link-draft-issue.ts`, `github-context.ts`, `worker-completion.ts`, `linked-pickup.ts`, `resume-arrivals.ts`, `metadata-recheck-cards.ts`, `workflow-log/capture.ts`, `App.tsx`, `dependencies.ts`, `rejected-draft-push.ts`, `board-preflight.ts`, `stopped-record.ts`, `reconcile-merges.cjs`, `unpublished-candidate.ts`, `bot-redo/request.ts`, `delivery-retry.ts`, `accept-stage-result.ts`, `track-alerts.ts`, `conversations/slack.ts`, `owner-merged-stopped.ts`, `dependency-bots/adopt.ts`, `workKey`, `retrospective-subject.ts`, `recovery-read-scope.ts`, `scheduled-captures.ts`, `ref_node_util`, `HistoryRefusal`, `cto-collector.ts`, `stale-base-update.ts`, `StageResult`, `covered-alert/observe.ts`, `Outbox.tsx`, `readiness/failed-check-diagnosis.ts`, `scheduled-work.ts`, `proof-comment.ts`, `MaintenanceRun`, `closeout-recovery.ts`, `CommandFailure`, `remove-candidate.ts`, `restart-writer.ts`, `sign-in-unpark.ts`, `marker-correction-task.ts`, `ref_node_path`, `PeoplePanel.tsx`, `coordination-pump.ts`, `Store`, `original-git.ts`, `it-specialist.ts`, `hasUncertainEffects`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `ticket-stage-runner.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06645569620253164 - nodes in this community are weakly interconnected._
- **Why does `GitHubDelivery` connect `TicketJob` to `metadata-admission.ts`, `observe-github-merges.ts`, `StageResult`, `harness-baseline.ts`, `requests.ts`, `holdReason`, `activeEffectId`, `handsOff`, `assignment-poll.ts`, `link-draft-issue.ts`, `linked-pickup.ts`, `workflow-log/capture.ts`, `metadata-recheck-cards.ts`, `dependencies.ts`, `board-preflight.ts`, `stopped-record.ts`, `unpublished-candidate.ts`, `bot-redo/request.ts`, `accept-stage-result.ts`, `track-alerts.ts`, `owner-merged-stopped.ts`, `dependency-bots/adopt.ts`, `workKey`, `recovery-read-scope.ts`, `launch-profile.ts`, `ref_node_util`, `HistoryRefusal`, `.emit`, `stale-base-update.ts`, `StageResult`, `covered-alert/observe.ts`, `readiness/failed-check-diagnosis.ts`, `closeout-recovery.ts`, `remove-candidate.ts`, `restart-writer.ts`, `marker-correction-task.ts`, `coordination-pump.ts`, `Store`, `original-git.ts`, `tracking-issue.ts`, `projectPolicy`, `hasUncertainEffects`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `sanitize` be split into smaller, more focused modules?**
  _Cohesion score 0.07118586476384642 - nodes in this community are weakly interconnected._
- **Should `trial-pr-edit.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11298701298701298 - nodes in this community are weakly interconnected._