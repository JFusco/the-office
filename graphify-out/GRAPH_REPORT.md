# Graph Report - the-office  (2026-12-31)

## Corpus Check
- 2085 files · ~976,132 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11671 nodes · 56370 edges · 228 communities (220 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1605 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d44be69e`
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
- record-trigger.ts
- resume-arrivals.ts
- github-readiness.ts
- decide-review.ts
- recovery-read-scope.ts
- call-scope.ts
- index.ts
- matchingOwner
- tracking-issue.ts
- handoff-admission.ts
- write-boundary.ts
- engine.ts
- credential-spans.ts
- App.tsx
- trial-pr-edit.ts
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- run-retrospective.ts
- command
- .save
- review-dependencies.ts
- LessonReviewActions.tsx
- github/issue-publication.ts
- PeoplePanel.tsx
- ref_node_crypto
- assignment-poll.ts
- currentAssignment
- route-activation.ts
- ref_node_sqlite
- lesson-selection.ts
- brain/brain-maintenance.ts
- jira-azure/issue-publication.ts
- intent.ts
- brain/reader.ts
- rate-limit-samples.ts
- incidents.ts
- scheduled-captures.ts
- Offices
- installation-token.ts
- cx
- admit-improvement.ts
- provider-progress-action.ts
- knowledge.ts
- credential-spans.ts
- stopped-record.ts
- github-proof.ts
- notifications.ts
- ref_node_path
- maintenance/maintenance.ts
- refresh-issue-state.cjs
- ref_zod
- run.ts
- pre-push-boundary.ts
- bot-redo/reconcile.ts
- server/conversations/recheck.ts
- ticket-stage-runner.ts
- jira-time.ts
- restoreInPlace
- covered-alert/observe.ts
- time-scope.ts
- coordination.ts
- scheduler.ts
- delivery-retry.ts
- sanitize
- observe-reservations.ts
- github.ts
- unsent-time.ts
- blocker-followups.ts
- original-git.ts
- scheduled-work.ts
- follow-up-tools.ts
- continue-ownership-read.ts
- timed-statements.ts
- shared.ts
- promotion-pr.ts
- Ticket
- Execute
- features.ts
- provider-observation.ts
- telemetry.ts
- change-scope.ts
- setup-stop-cap.ts
- activeEffectId
- supplemental-assignment.ts
- history-budget.ts
- .getEffect
- ticket-evidence.ts
- features/commands.ts
- projects.ts
- service-health.ts
- projectPolicy
- prewriter.ts
- interrupted-work-recovery.ts
- useOfficePreferences.ts
- state-parts.ts
- backlog-promotion.ts
- deploy-plan.ts
- enrollment-gate.ts
- failed-native-archive.ts
- .emit
- commit-object.ts
- snapshot-stores.ts
- transport.ts
- indeterminate
- MaintenanceRun
- deploy-command.ts
- source-review-evidence.ts
- worker-runtime.ts
- telemetry/report.ts
- on-merge-sync.cjs
- project-graphql.ts
- merge-wiki-sync.cjs
- process.ts
- detail-html.cjs
- daily-cto.ts
- workflow-log/capture.ts
- observe-github-merges.ts
- quota-writer-attribution.ts
- conversations/conversations.ts
- RecoveryReadEvidence
- audit-plan-candidates.cjs
- it-report.ts
- security.ts
- accessibility-sources.ts
- jira-to-do.ts
- contracts/write-identity.ts
- TelemetryPanel.tsx
- owner-landing.ts
- session-context-client.ts
- ServiceHealthPanel.tsx
- compare-handoffs.ts
- blocked-causes.ts
- session-bridge.ts
- retry-publication.ts
- hours-history.ts
- cost-ledger.ts
- archive-plan.cjs
- judge-resumes.ts
- run-accounting.ts
- QuestionStepper.tsx
- session-context-file.ts
- unsettledEffects
- statusField
- pre-tool-vendor-readback.ts
- harness-baseline.ts
- lessons-view.ts
- command-registry.ts
- poll-timings.ts
- pr-observation-graphql.ts
- routing.cjs
- provider-evidence.ts
- wiki-graph.cjs
- plans.cjs
- spawn-command.ts
- ref_node_child_process
- session-context-file.ts
- provider-email.ts
- retrospective-prompt.ts
- unit-test-scope.mjs
- controller-runtime.ts
- recorded-gh-command.ts
- reuse-quality.mjs
- session-scope.ts
- publish-pr.ts
- remove-candidate.ts
- source-review-boundary.ts
- app-config.ts
- it-request.ts
- JiraWorklogTransport
- trial-comment.ts
- dependabot-tracker-timeline.ts
- publish-refresh.cjs
- github-delivery.ts
- observe-prs.ts
- checkout-status.ts
- scan.ts
- common.cjs
- excerpts.ts
- offices.ts
- reconcile-merges.cjs
- workflow-audit/audit.ts
- release-marker-policy.ts
- Coordinator
- GitHubOperations
- link-draft-issue.ts
- wiki-check.ts
- push-credentials.ts
- team-conversation-pump.ts
- GitHubDelivery
- DeploymentFence
- launch-profile.ts
- delivery-scratch.ts
- github-check-selection.ts
- codex-rollout.ts
- retired-links.cjs
- HistoryRefusal
- redact-evidence.ts
- metadata-park-words.ts
- verified-ci-retry.ts
- useLiveTiming.ts
- validate_pr_body.cjs
- extract-worker.mjs
- call-ledger.ts
- extract-worker.mjs
- assignment-poll-interval.ts
- helper-usage.ts
- session-snapshot-cleanup.ts
- run-evidence.ts
- run-usage.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts
- packed-consumer-pnpm.ts
- validate_wiki_pr_body.cjs
- plan-competition.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 825 edges
2. `TicketJob` - 506 edges
3. `digest()` - 475 edges
4. `GitHubDelivery` - 274 edges
5. `command()` - 222 edges
6. `holdReason()` - 214 edges
7. `currentAssignment()` - 214 edges
8. `workKey()` - 176 edges
9. `OfficeSnapshot` - 168 edges
10. `StageResult` - 165 edges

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
- 2-file cycle: `server/delivery/readiness/automation-merge.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts`
- 2-file cycle: `server/delivery/recovery/marker/recheck.ts -> server/scheduling/requests.ts -> server/delivery/recovery/marker/recheck.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (228 total, 8 thin omitted)

### Community 0 - "read-only-stop.ts"
Cohesion: 0.05
Nodes (65): nextAttemptAt(), finishedSubjectResolution(), jiraReconcilePrompt(), historicalQAInterruptions(), ticketHistory(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA() (+57 more)

### Community 1 - "digest"
Cohesion: 0.04
Nodes (150): assertParkDecision(), assertParkLocal(), Parked, metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId() (+142 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.04
Nodes (100): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+92 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (141): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+133 more)

### Community 4 - "reconcile-ci-diagnosis.ts"
Cohesion: 0.09
Nodes (40): verifyMergeActions(), verifySuccessorRun(), verifySuccessorTag(), Fetch, NpmPublication, statementSchema, verifyNpmPublication(), recoverSuccessorPublication() (+32 more)

### Community 5 - "agents.ts"
Cohesion: 0.03
Nodes (95): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+87 more)

### Community 6 - "retired-completion.ts"
Cohesion: 0.09
Nodes (30): ActionFact, harperReviewed(), maintenanceAction(), BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner() (+22 more)

### Community 7 - "record-trigger.ts"
Cohesion: 0.10
Nodes (48): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), currentTerminalCandidates(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning() (+40 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.03
Nodes (181): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+173 more)

### Community 9 - "github-readiness.ts"
Cohesion: 0.09
Nodes (69): majorBranch(), majorTurn(), retirable(), openJobOwner(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict() (+61 more)

### Community 10 - "decide-review.ts"
Cohesion: 0.05
Nodes (119): assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), recoverCompletedQuota(), reviewedImplementer(), scratchInstructions(), reviewInstructions(), deliveryTask() (+111 more)

### Community 11 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.08
Nodes (47): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+39 more)

### Community 13 - "index.ts"
Cohesion: 0.04
Nodes (79): Link, linkFeature(), featureRoute(), resumeSwitch(), close(), config, itSpecialist, loadedRevision (+71 more)

### Community 14 - "matchingOwner"
Cohesion: 0.08
Nodes (70): ProjectCard, AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+62 more)

### Community 15 - "tracking-issue.ts"
Cohesion: 0.09
Nodes (37): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+29 more)

### Community 16 - "handoff-admission.ts"
Cohesion: 0.09
Nodes (48): actionKey(), bindings(), bound(), CATEGORIZED, claimed(), Entry, episodeAt(), executing() (+40 more)

### Community 17 - "write-boundary.ts"
Cohesion: 0.09
Nodes (29): KeychainKeySource, Execute, keychainKeySource(), AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER (+21 more)

### Community 18 - "engine.ts"
Cohesion: 0.05
Nodes (45): noQuotaHold, ResumeProject, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+37 more)

### Community 19 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 20 - "App.tsx"
Cohesion: 0.04
Nodes (87): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, receiptLabel(), recheckLabels, slackMessageStatus() (+79 more)

### Community 21 - "trial-pr-edit.ts"
Cohesion: 0.11
Nodes (37): bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive, Revision (+29 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (86): actionFacts(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+78 more)

### Community 23 - "index.tsx"
Cohesion: 0.06
Nodes (88): OutboxSavedImplementation(), apply(), review(), reconcile(), authors, FeatureConversation(), ApprovalPreview(), loadPreview() (+80 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (65): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+57 more)

### Community 25 - "deploy.ts"
Cohesion: 0.08
Nodes (61): fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS (+53 more)

### Community 26 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (76): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+68 more)

### Community 27 - "command"
Cohesion: 0.04
Nodes (96): ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction(), unknown (+88 more)

### Community 28 - ".save"
Cohesion: 0.06
Nodes (73): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+65 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (58): [cmd,...rawArgs], AppTrialCommandIO, ActiveRelease, readActiveRelease(), INVENTORY_FILE, writeDurableIfAbsent(), recordActive(), releasePaths() (+50 more)

### Community 30 - "LessonReviewActions.tsx"
Cohesion: 0.11
Nodes (30): lessonDecisionState(), OutboxLessonDecision(), save(), evidenceText(), field(), jsonString(), opening(), lessonIssueFeedback() (+22 more)

### Community 31 - "github/issue-publication.ts"
Cohesion: 0.08
Nodes (40): PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number(), same() (+32 more)

### Community 32 - "PeoplePanel.tsx"
Cohesion: 0.12
Nodes (36): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+28 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.06
Nodes (107): unreplayableQuotaWriter(), writerRestartInstruction(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds() (+99 more)

### Community 34 - "assignment-poll.ts"
Cohesion: 0.08
Nodes (41): requeueSpentPreflight(), cleanupDeliveryScratch(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+33 more)

### Community 35 - "currentAssignment"
Cohesion: 0.04
Nodes (130): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+122 more)

### Community 36 - "route-activation.ts"
Cohesion: 0.12
Nodes (33): ActiveEntry, RollbackEntry, RouteEntry, prEditProofRefusal(), appHistory(), bindingMatches(), configuredBinding(), held() (+25 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (70): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+62 more)

### Community 38 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (46): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+38 more)

### Community 39 - "brain/brain-maintenance.ts"
Cohesion: 0.12
Nodes (21): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+13 more)

### Community 40 - "jira-azure/issue-publication.ts"
Cohesion: 0.12
Nodes (14): intakeJql(), intakeLocation(), Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText() (+6 more)

### Community 41 - "intent.ts"
Cohesion: 0.12
Nodes (26): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+18 more)

### Community 42 - "brain/reader.ts"
Cohesion: 0.13
Nodes (8): BrainGraph, BrainReader, CommittedBrain, GraphNode, GraphPage, hash, Note, sha

### Community 43 - "rate-limit-samples.ts"
Cohesion: 0.08
Nodes (18): GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, WriteCredential, AuthenticationCounters, SelectedWriter, credentialOptions() (+10 more)

### Community 44 - "incidents.ts"
Cohesion: 0.07
Nodes (56): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), identity(), reserved (+48 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (52): automaticPickupStatus(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+44 more)

### Community 46 - "Offices"
Cohesion: 0.11
Nodes (10): QuestionNotifications, connectInitiative(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, recoveryReadProject() (+2 more)

### Community 47 - "installation-token.ts"
Cohesion: 0.16
Nodes (16): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, fetchTransport(), HttpsTransport, InstallationToken (+8 more)

### Community 48 - "cx"
Cohesion: 0.08
Nodes (63): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+55 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (89): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+81 more)

### Community 50 - "provider-progress-action.ts"
Cohesion: 0.09
Nodes (45): githubProgressAction(), openActions(), label(), newerThan(), observed(), pendingBuildTimings(), providerProgressAction(), Timings (+37 more)

### Community 51 - "knowledge.ts"
Cohesion: 0.05
Nodes (71): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), learningMetrics() (+63 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (62): WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome (+54 more)

### Community 54 - "github-proof.ts"
Cohesion: 0.20
Nodes (10): file, run, runs, safeComparison(), sha, time, positive, PublisherRecovery (+2 more)

### Community 55 - "notifications.ts"
Cohesion: 0.06
Nodes (42): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+34 more)

### Community 56 - "ref_node_path"
Cohesion: 0.03
Nodes (272): closeoutReceipt(), resumeReviewedMerge(), majorEvidence(), majorSeal(), Step, commands, supplementalSeal(), assertCoreCloseoutCoverage() (+264 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (41): captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), captureFollowUpFailure(), missingFollowUpReport(), followUpCommandFormat() (+33 more)

### Community 58 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 59 - "ref_zod"
Cohesion: 0.05
Nodes (71): commit, comparison, sha, artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry (+63 more)

### Community 60 - "run.ts"
Cohesion: 0.12
Nodes (28): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, effectEvidenceRef(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, workerEvidenceRef(), INVOCATION_SOURCE_REFS (+20 more)

### Community 61 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 62 - "bot-redo/reconcile.ts"
Cohesion: 0.09
Nodes (52): PinCourierCommitHeadMismatch, REBASE, rebaseArgs(), rebaseComment(), matchesRedo(), RedoPayload, retirePreparation(), LINK_RESTORED_AWAITING_OBSERVATION (+44 more)

### Community 63 - "server/conversations/recheck.ts"
Cohesion: 0.16
Nodes (19): admitRecheck(), dispatchRecheck(), resumablePilots(), slackSubject(), target(), Topic, projectSlackDeliveries(), dueSlackReread() (+11 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (71): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+63 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.08
Nodes (51): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+43 more)

### Community 66 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 67 - "covered-alert/observe.ts"
Cohesion: 0.06
Nodes (72): recordCandidateCleanup(), maintenanceCandidate(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), accountedWrite(), OwnerCloseoutBoard, publishedHead() (+64 more)

### Community 68 - "time-scope.ts"
Cohesion: 0.15
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 69 - "coordination.ts"
Cohesion: 0.07
Nodes (72): MergeNotifications, reconcileNoticeConfirmations(), pendingCoveredBinding(), implementationLane(), admissionMarker(), conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim() (+64 more)

### Community 70 - "scheduler.ts"
Cohesion: 0.14
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (54): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+46 more)

### Community 72 - "sanitize"
Cohesion: 0.07
Nodes (87): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+79 more)

### Community 73 - "observe-reservations.ts"
Cohesion: 0.10
Nodes (58): currentOutbox(), material(), reservationOutbox(), deliveryRetryDecisions(), pinCourierTracker(), Explanation, explanations, landingExplanation() (+50 more)

### Community 74 - "github.ts"
Cohesion: 0.11
Nodes (25): GitHubMonitor, Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp(), ListedIssue (+17 more)

### Community 75 - "unsent-time.ts"
Cohesion: 0.18
Nodes (20): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Board, boardHours(), coverageSeconds(), fullReceipt() (+12 more)

### Community 76 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (60): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), acceptedCompletionResolution() (+52 more)

### Community 77 - "original-git.ts"
Cohesion: 0.27
Nodes (17): fetchMissingTips(), hasCommit(), isSha(), Options, shallowBoundaries(), unreadable(), walkCommits(), WalkedCommit (+9 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (47): readOnlyHistory(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership() (+39 more)

### Community 79 - "follow-up-tools.ts"
Cohesion: 0.15
Nodes (22): cardSchema, commentSchema, followUpReceipt(), FollowUpReceipt, followUpWrite(), FollowUpWrite, id, providerId (+14 more)

### Community 80 - "continue-ownership-read.ts"
Cohesion: 0.18
Nodes (18): OwnershipRead, continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource() (+10 more)

### Community 81 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 82 - "shared.ts"
Cohesion: 0.02
Nodes (179): isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), quotaEffects(), readQuotaEffects(), expiredRefusal() (+171 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 84 - "Ticket"
Cohesion: 0.07
Nodes (42): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+34 more)

### Community 85 - "Execute"
Cohesion: 0.11
Nodes (46): Execute, readBackOrThrow(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane() (+38 more)

### Community 86 - "features.ts"
Cohesion: 0.06
Nodes (60): mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document(), featureRoot() (+52 more)

### Community 87 - "provider-observation.ts"
Cohesion: 0.07
Nodes (47): returnSelection(), assertCurrent(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), correlatedBuild(), hasPendingDelivery(), resumeAfterSignIn() (+39 more)

### Community 88 - "telemetry.ts"
Cohesion: 0.12
Nodes (19): CacheWriteDuration, CODEX_ROWS, ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates, basisOf() (+11 more)

### Community 89 - "change-scope.ts"
Cohesion: 0.10
Nodes (35): ApproachSchema, LEVELS, levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled(), statedApproach() (+27 more)

### Community 90 - "setup-stop-cap.ts"
Cohesion: 0.21
Nodes (15): parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), confirmSetupStopCap(), consecutiveSetupStops(), Counted (+7 more)

### Community 91 - "activeEffectId"
Cohesion: 0.08
Nodes (78): hasLaneEffect(), readBackLegacyLane(), Route, assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold, CheckoutSource (+70 more)

### Community 92 - "supplemental-assignment.ts"
Cohesion: 0.06
Nodes (87): HarnessControl, withHarnessWork(), automationEffectsRefusal(), UnresolvedAutomationWrites, assessMajor(), Candidate, ancestry, deferred (+79 more)

### Community 93 - "history-budget.ts"
Cohesion: 0.20
Nodes (7): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, ClassifyInput, Execute

### Community 94 - ".getEffect"
Cohesion: 0.07
Nodes (50): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+42 more)

### Community 95 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (30): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+22 more)

### Community 96 - "features/commands.ts"
Cohesion: 0.12
Nodes (55): commandFeature(), reviewQuestions(), automaticIntakeWait(), reserveReplacement(), stageBudget(), confirmBrief(), classifyFeatureFailure(), automaticEnabled() (+47 more)

### Community 97 - "projects.ts"
Cohesion: 0.05
Nodes (69): [id, job, ...extra], project, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+61 more)

### Community 98 - "service-health.ts"
Cohesion: 0.06
Nodes (37): replacedReadback(), providerFailure(), recoveryWait(), informationalRecovery(), ITSpecialist, ownAzureCheck(), delays, recoverAttempt() (+29 more)

### Community 99 - "projectPolicy"
Cohesion: 0.06
Nodes (53): publisherReviewEvidence(), ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait() (+45 more)

### Community 100 - "prewriter.ts"
Cohesion: 0.25
Nodes (13): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion() (+5 more)

### Community 101 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 102 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.19
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 104 - "backlog-promotion.ts"
Cohesion: 0.06
Nodes (90): refreshBacklogPromotionOutbox(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES (+82 more)

### Community 105 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (45): runningRevision(), runningRevision(), Body, DeploymentFenceState, runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+37 more)

### Community 106 - "enrollment-gate.ts"
Cohesion: 0.32
Nodes (13): bindFeature(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+5 more)

### Community 107 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (47): withWriteCredential(), nativeRecoveryAuthority(), projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold (+39 more)

### Community 108 - ".emit"
Cohesion: 0.08
Nodes (43): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), admitPublisherRecovery(), bindDiscoveryResume(), DiscoveryResumeInput (+35 more)

### Community 109 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "transport.ts"
Cohesion: 0.15
Nodes (12): contents, inspectedGraphifyCheckout(), within(), workflow, WorkflowJob, auditGhOptions, ghConfigIsCurrent(), ProviderRead (+4 more)

### Community 112 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 113 - "MaintenanceRun"
Cohesion: 0.13
Nodes (26): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), cmsOwns() (+18 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.08
Nodes (48): readControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck, controllerStartFailure(), START_CHECK_TIMEOUT_MS, controllerOf(), deployCommand(), report() (+40 more)

### Community 115 - "source-review-evidence.ts"
Cohesion: 0.04
Nodes (93): original(), BaselineClaim, readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+85 more)

### Community 116 - "worker-runtime.ts"
Cohesion: 0.03
Nodes (91): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), assertBriefingScope(), taskBriefing() (+83 more)

### Community 117 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): TelemetryReport, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+7 more)

### Community 118 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 119 - "project-graphql.ts"
Cohesion: 0.06
Nodes (91): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+83 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "process.ts"
Cohesion: 0.09
Nodes (28): approveFeature(), featureById(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, helperTelemetry() (+20 more)

### Community 122 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 123 - "daily-cto.ts"
Cohesion: 0.03
Nodes (94): deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+86 more)

### Community 124 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (26): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+18 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 126 - "quota-writer-attribution.ts"
Cohesion: 0.23
Nodes (14): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+6 more)

### Community 127 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (21): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+13 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 131 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 132 - "accessibility-sources.ts"
Cohesion: 0.11
Nodes (34): disqualifiedPlacements, initialBacklogStatus(), defaultPickupStatus(), boardStatusIdentity(), actionable(), affectedScopes, assignedAsExpected(), closingPull() (+26 more)

### Community 133 - "jira-to-do.ts"
Cohesion: 0.18
Nodes (18): deliveryIntakeBlocker(), intakeControls(), openPulls(), enumerateIntakeList(), applyIntakeObservation(), jiraIssueRows(), prepareTriageHandoff(), afterProviderCutoff() (+10 more)

### Community 134 - "contracts/write-identity.ts"
Cohesion: 0.44
Nodes (8): botEditor(), comparePatchHistory(), editQualification(), isFirstAppEdit(), PatchObservation, PatchSnapshot, EffectWriter, WriteActivation

### Community 135 - "TelemetryPanel.tsx"
Cohesion: 0.20
Nodes (19): BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles(), command() (+11 more)

### Community 136 - "owner-landing.ts"
Cohesion: 0.09
Nodes (42): failedTargetRun(), failing, passing, PushEvidence, PushResult, targetPush(), IntegrationEvidence, landingIntegration() (+34 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.09
Nodes (24): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, InventoryScan, ContextThread (+16 more)

### Community 138 - "ServiceHealthPanel.tsx"
Cohesion: 0.14
Nodes (23): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics() (+15 more)

### Community 139 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 140 - "blocked-causes.ts"
Cohesion: 0.23
Nodes (9): effectiveCause(), REPLACED, BLOCKED_CAUSES, NONE, ProjectReadiness, CountedCause, ProgressionItem, SchedulerState (+1 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.11
Nodes (31): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+23 more)

### Community 142 - "retry-publication.ts"
Cohesion: 0.17
Nodes (11): Attempt, commit, date, files, id, pull, ref, refresh (+3 more)

### Community 143 - "hours-history.ts"
Cohesion: 0.10
Nodes (34): Attempt, ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection() (+26 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (27): NOT_LANDED_SETTLE_MS, captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId() (+19 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (46): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+38 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.19
Nodes (14): BoundedRead, backfillClaudeCost(), CompletionReader, COMPLETION_MAX_BYTES, completionAccounting(), markCaptureStart(), readCompletion(), RECONCILE_GRACE_MS (+6 more)

### Community 148 - "QuestionStepper.tsx"
Cohesion: 0.12
Nodes (28): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, FeatureRoundAuthor, OutboxQuestionRound(), send() (+20 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "unsettledEffects"
Cohesion: 0.17
Nodes (19): draftStoppedByInvestigation(), isInvestigationClaim(), BOARD_STOP, boardOnly(), DraftAdmission, draftRetryAdmission(), NOT_AT_TARGET, ref() (+11 more)

### Community 151 - "statusField"
Cohesion: 0.08
Nodes (58): recheckBasePreflight(), initialBacklog(), initialManualStart(), Lane, laneName(), MOVABLE, movableLane(), moveLane() (+50 more)

### Community 152 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (32): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+24 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 154 - "lessons-view.ts"
Cohesion: 0.32
Nodes (11): OfficeProposal, RetrospectiveRecord, WeeklyRollup, Group, summarize(), LessonsView, lessonsView(), newest() (+3 more)

### Community 155 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 156 - "poll-timings.ts"
Cohesion: 0.13
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (56): timeout, withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError (+48 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "provider-evidence.ts"
Cohesion: 0.15
Nodes (14): id, job, pageSchema, repository, RunBinding, runSchema, sha, step (+6 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.09
Nodes (34): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+26 more)

### Community 163 - "ref_node_child_process"
Cohesion: 0.15
Nodes (8): file, folder, logs, root, qualify(), { execFileSync }, mergeGh(), repositoryRead()

### Community 164 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+5 more)

### Community 165 - "provider-email.ts"
Cohesion: 0.28
Nodes (8): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user

### Community 166 - "retrospective-prompt.ts"
Cohesion: 0.39
Nodes (6): brainMaintenance(), PUBLICATION_EVIDENCE, BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT

### Community 167 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 168 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (18): project, [projectId, jobId, ...extra], file, project, root, projectData(), StoreDatabase, controllerEffects() (+10 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 171 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 172 - "publish-pr.ts"
Cohesion: 0.03
Nodes (130): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), CheckoutMismatch (+122 more)

### Community 173 - "remove-candidate.ts"
Cohesion: 0.11
Nodes (34): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), Execute (+26 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.12
Nodes (28): sourceGap, priorComparisons(), savedSourceEvidence(), readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider (+20 more)

### Community 175 - "app-config.ts"
Cohesion: 0.11
Nodes (29): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+21 more)

### Community 176 - "it-request.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 178 - "trial-comment.ts"
Cohesion: 0.09
Nodes (47): CommentReceipt, ProofComment, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork() (+39 more)

### Community 179 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+2 more)

### Community 180 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 181 - "github-delivery.ts"
Cohesion: 0.02
Nodes (208): currentBoundWorker(), readBoundRecovery(), readBoundResult(), removeAdoptedClone(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+200 more)

### Community 182 - "observe-prs.ts"
Cohesion: 0.14
Nodes (27): retireBotClosedPRs(), intentState(), observeMetadataParks(), sentState(), resumeProviderReviews(), observeFailedMergeChecks(), observe(), checksReadAgain() (+19 more)

### Community 183 - "checkout-status.ts"
Cohesion: 0.20
Nodes (9): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent, trustedInstallation() (+1 more)

### Community 184 - "scan.ts"
Cohesion: 0.05
Nodes (85): checkProvenance(), carry(), Checks, ChecksForHead, labels, Observation, terminal, instant() (+77 more)

### Community 185 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 186 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 187 - "offices.ts"
Cohesion: 0.06
Nodes (83): ConversationRetry, reconcileConversation(), commit(), positiveProviderId(), workflowComparison(), suggestions(), knowledgeActivity(), assessments() (+75 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "workflow-audit/audit.ts"
Cohesion: 0.13
Nodes (25): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+17 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "Coordinator"
Cohesion: 0.08
Nodes (3): savePickup(), coordination(), Coordinator

### Community 192 - "GitHubOperations"
Cohesion: 0.31
Nodes (5): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 194 - "link-draft-issue.ts"
Cohesion: 0.30
Nodes (12): assertDraftClaimHistory(), DRAFT_COMMENT_REFUSAL, draftCommentOmitted(), omissionBinding(), omissionId(), protectedOriginalClaim(), recordDraftCommentOmission(), accountRead() (+4 more)

### Community 195 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 196 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 197 - "team-conversation-pump.ts"
Cohesion: 0.21
Nodes (17): assertConversationReadback(), consultDeliveryTeam(), validateDiscussionHelp(), queueAnsweredRecheck(), pump(), answersGoalEvidenceRequest(), acceptedGoalReport(), GOAL_REPORT_GUIDANCE (+9 more)

### Community 198 - "GitHubDelivery"
Cohesion: 0.03
Nodes (87): runHarnessStage(), Check, harnessChecks(), harnessValidate(), harnessValidationEligible(), scriptExit(), GitHubDelivery, assertUnpublishedEffects() (+79 more)

### Community 199 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 201 - "launch-profile.ts"
Cohesion: 0.47
Nodes (6): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 202 - "delivery-scratch.ts"
Cohesion: 0.27
Nodes (13): cleanOne(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry, detachedPath() (+5 more)

### Community 203 - "github-check-selection.ts"
Cohesion: 0.06
Nodes (72): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+64 more)

### Community 204 - "codex-rollout.ts"
Cohesion: 0.33
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 207 - "HistoryRefusal"
Cohesion: 0.11
Nodes (38): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+30 more)

### Community 208 - "redact-evidence.ts"
Cohesion: 0.16
Nodes (14): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+6 more)

### Community 209 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 210 - "verified-ci-retry.ts"
Cohesion: 0.14
Nodes (21): graphifyPath, shaPattern, assertQualitySourceBound(), Binding, entry, inventory, qualityBytes(), qualityScriptEvidence() (+13 more)

### Community 212 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 219 - "assignment-poll-interval.ts"
Cohesion: 0.23
Nodes (12): cleanupDue(), promotionEffects(), unsettledAlert(), listenerHealth(), IDLE_POLL_INTERVAL_MS, idleForPolling(), intakeWritePending(), nextPollDelay() (+4 more)

### Community 221 - "helper-usage.ts"
Cohesion: 0.24
Nodes (11): done(), readBoundedNoFollow(), HELPER_STDOUT_MAX_BYTES, helperAccounting(), codexPriceRef(), claudeAccounting(), codexAccounting(), merge() (+3 more)

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 224 - "run-evidence.ts"
Cohesion: 0.47
Nodes (4): comparable(), EvidenceOutcome, recordRunEvidence(), RunAccounting

### Community 225 - "run-usage.ts"
Cohesion: 0.32
Nodes (6): CodexRollout, claudeCrashZero(), claudeUsage(), codexUsage(), count(), RunUsage

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 243 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 246 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `read-only-stop.ts`, `digest`, `reconcile-ci-diagnosis.ts`, `agents.ts`, `retired-completion.ts`, `record-trigger.ts`, `resume-arrivals.ts`, `github-readiness.ts`, `decide-review.ts`, `index.ts`, `matchingOwner`, `tracking-issue.ts`, `handoff-admission.ts`, `write-boundary.ts`, `engine.ts`, `trial-pr-edit.ts`, `incidents/routes.ts`, `ref_node_fs`, `deploy.ts`, `run-retrospective.ts`, `command`, `.save`, `github/issue-publication.ts`, `ref_node_crypto`, `assignment-poll.ts`, `currentAssignment`, `route-activation.ts`, `ref_node_sqlite`, `lesson-selection.ts`, `brain/brain-maintenance.ts`, `jira-azure/issue-publication.ts`, `intent.ts`, `scheduled-captures.ts`, `Offices`, `admit-improvement.ts`, `provider-progress-action.ts`, `knowledge.ts`, `stopped-record.ts`, `notifications.ts`, `ref_node_path`, `maintenance/maintenance.ts`, `ref_zod`, `run.ts`, `bot-redo/reconcile.ts`, `server/conversations/recheck.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `covered-alert/observe.ts`, `time-scope.ts`, `coordination.ts`, `scheduler.ts`, `delivery-retry.ts`, `sanitize`, `observe-reservations.ts`, `github.ts`, `unsent-time.ts`, `blocker-followups.ts`, `scheduled-work.ts`, `continue-ownership-read.ts`, `promotion-pr.ts`, `Ticket`, `Execute`, `features.ts`, `provider-observation.ts`, `activeEffectId`, `supplemental-assignment.ts`, `history-budget.ts`, `.getEffect`, `ticket-evidence.ts`, `features/commands.ts`, `projects.ts`, `projectPolicy`, `prewriter.ts`, `interrupted-work-recovery.ts`, `state-parts.ts`, `backlog-promotion.ts`, `enrollment-gate.ts`, `failed-native-archive.ts`, `.emit`, `indeterminate`, `MaintenanceRun`, `source-review-evidence.ts`, `worker-runtime.ts`, `project-graphql.ts`, `process.ts`, `daily-cto.ts`, `observe-github-merges.ts`, `conversations/conversations.ts`, `accessibility-sources.ts`, `jira-to-do.ts`, `owner-landing.ts`, `ServiceHealthPanel.tsx`, `session-bridge.ts`, `hours-history.ts`, `cost-ledger.ts`, `judge-resumes.ts`, `run-accounting.ts`, `unsettledEffects`, `statusField`, `pre-tool-vendor-readback.ts`, `poll-timings.ts`, `pr-observation-graphql.ts`, `controller-runtime.ts`, `publish-pr.ts`, `remove-candidate.ts`, `source-review-boundary.ts`, `app-config.ts`, `it-request.ts`, `trial-comment.ts`, `dependabot-tracker-timeline.ts`, `github-delivery.ts`, `offices.ts`, `GitHubOperations`, `link-draft-issue.ts`, `push-credentials.ts`, `team-conversation-pump.ts`, `GitHubDelivery`, `delivery-scratch.ts`, `HistoryRefusal`, `assignment-poll-interval.ts`, `run-evidence.ts`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `read-only-stop.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.052947052947052944 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `reconcile-ci-diagnosis.ts`, `resume-arrivals.ts`, `github-readiness.ts`, `decide-review.ts`, `tracking-issue.ts`, `handoff-admission.ts`, `trial-pr-edit.ts`, `pre-tool-vendor-readback.ts`, `currentAssignment`, `ref_node_sqlite`, `intent.ts`, `publish-pr.ts`, `remove-candidate.ts`, `provider-progress-action.ts`, `knowledge.ts`, `github-delivery.ts`, `observe-prs.ts`, `ref_node_path`, `maintenance/maintenance.ts`, `offices.ts`, `workflow-audit/audit.ts`, `release-marker-policy.ts`, `server/conversations/recheck.ts`, `covered-alert/observe.ts`, `wiki-check.ts`, `coordination.ts`, `GitHubDelivery`, `sanitize`, `github-check-selection.ts`, `scheduled-work.ts`, `follow-up-tools.ts`, `continue-ownership-read.ts`, `shared.ts`, `Execute`, `provider-observation.ts`, `activeEffectId`, `supplemental-assignment.ts`, `projectPolicy`, `failed-native-archive.ts`, `.emit`, `MaintenanceRun`, `source-review-evidence.ts`, `worker-runtime.ts`, `project-graphql.ts`, `quota-writer-attribution.ts`, `conversations/conversations.ts`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.04228855721393035 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `digest`, `officeTime`, `reconcile-ci-diagnosis.ts`, `retired-completion.ts`, `record-trigger.ts`, `resume-arrivals.ts`, `github-readiness.ts`, `decide-review.ts`, `recovery-read-scope.ts`, `owner-landing.ts`, `call-scope.ts`, `matchingOwner`, `tracking-issue.ts`, `ServiceHealthPanel.tsx`, `unsettledEffects`, `statusField`, `run-retrospective.ts`, `ref_node_crypto`, `assignment-poll.ts`, `currentAssignment`, `publish-pr.ts`, `remove-candidate.ts`, `github-delivery.ts`, `github-proof.ts`, `observe-prs.ts`, `ref_node_path`, `stopped-record.ts`, `scan.ts`, `bot-redo/reconcile.ts`, `ticket-stage-runner.ts`, `link-draft-issue.ts`, `covered-alert/observe.ts`, `coordination.ts`, `GitHubDelivery`, `delivery-retry.ts`, `scheduler.ts`, `observe-reservations.ts`, `delivery-scratch.ts`, `github-check-selection.ts`, `sanitize`, `scheduled-work.ts`, `verified-ci-retry.ts`, `Execute`, `provider-observation.ts`, `activeEffectId`, `supplemental-assignment.ts`, `assignment-poll-interval.ts`, `.getEffect`, `prewriter.ts`, `interrupted-work-recovery.ts`, `backlog-promotion.ts`, `enrollment-gate.ts`, `worker-runtime.ts`, `plan-competition.ts`, `project-graphql.ts`, `daily-cto.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.03517371861025112 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.04888334521263958 - nodes in this community are weakly interconnected._