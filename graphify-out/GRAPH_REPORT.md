# Graph Report - the-office  (2026-12-30)

## Corpus Check
- 2071 files · ~966,043 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11569 nodes · 55731 edges · 236 communities (228 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1589 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `95f4cbcc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- project-graphql.ts
- publish-pr.ts
- MapView.tsx
- officeTime
- link-draft-issue.ts
- agents.ts
- retired-completion.ts
- run-retrospective.ts
- resume-arrivals.ts
- automation-merge.ts
- StageResult
- recovery-read-scope.ts
- metered-runner.ts
- index.ts
- park-writes.ts
- routing.ts
- blocker-followups.ts
- restart-writer.ts
- azure.ts
- credential-spans.ts
- App.tsx
- MaintenanceRun
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- retrospective-subject.ts
- process.ts
- .save
- review-dependencies.ts
- worker-runtime.ts
- vendor-issue.ts
- Role
- resume-arrivals.ts
- assignment-poll.ts
- digest
- supplemental-assignment.ts
- ref_node_sqlite
- knowledge.ts
- evidence-digest.ts
- jira-azure/issue-publication.ts
- intent.ts
- api-routes.ts
- rate-limit-samples.ts
- incidents.ts
- scheduled-captures.ts
- offices.ts
- installation-token.ts
- cx
- admit-improvement.ts
- shared.ts
- reconcileGitHubWrite
- credential-spans.ts
- stopped-record.ts
- pr-observation-shape.ts
- daily-cto.ts
- ref_node_path
- maintenance/maintenance.ts
- refresh-issue-state.cjs
- cms-handoff/capture.ts
- investigations/ledger.ts
- pre-push-boundary.ts
- bot-redo/reconcile.ts
- source-review-evidence.ts
- ticket-stage-runner.ts
- jira-time.ts
- provider-observation.ts
- accept-stage-result.ts
- time-scope.ts
- coordination-pump.ts
- Store
- delivery-retry.ts
- sanitize
- observe-reservations.ts
- run.ts
- judge-resumes.ts
- assignment-prompt.ts
- original-git.ts
- scheduled-work.ts
- write-boundary.ts
- unit-test-scope.mjs
- repair.ts
- tracking-issue.ts
- promotion-pr.ts
- Ticket
- Execute
- ref_node_crypto
- coordination-tick.ts
- accessibility-sources.ts
- qa/assignment.ts
- team-conversation-pump.ts
- .getEffect
- qa-diagnostics.ts
- read-only-stop.ts
- trial-comment.ts
- ticket-evidence.ts
- time-ledger.ts
- projects.ts
- EffectIntent
- .emit
- coordination.ts
- notifications.ts
- preferences-store.ts
- store.ts
- handsOff
- deploy-plan.ts
- assignment-poll-interval.ts
- failed-native-archive.ts
- continue-ownership-read.ts
- trial-packet.ts
- snapshot-stores.ts
- sign-in-unpark.ts
- indeterminate
- owner-merged-stopped.ts
- ref_zod
- publish-refresh.cjs
- service-health.ts
- unsettledEffects
- on-merge-sync.cjs
- retry-binding.ts
- merge-wiki-sync.cjs
- pilot-delivery.ts
- retire-backlogged.ts
- draft-provenance.ts
- workflow-log/capture.ts
- observe-github-merges.ts
- run-accounting.ts
- conversations/conversations.ts
- RecoveryReadEvidence
- audit-plan-candidates.cjs
- jira-stage.ts
- app-config.ts
- ITDeskBlockers.tsx
- follow-up-tools.ts
- delivery-progress.ts
- TelemetryPanel.tsx
- observe-prs.ts
- session-context-client.ts
- dependabot-tracker-timeline.ts
- compare-handoffs.ts
- delivery-evidence.ts
- session-bridge.ts
- draft-retry.ts
- hours-history.ts
- cost-ledger.ts
- archive-plan.cjs
- work.ts
- store/effects.ts
- features.ts
- session-context-file.ts
- call-ledger.ts
- board-preflight.ts
- pre-tool-vendor-proof.ts
- harness-baseline.ts
- covered-alert/observe.ts
- retire-bot-closed-pr.ts
- poll-timings.ts
- pr-observation-graphql.ts
- routing.cjs
- workflow-audit/audit.ts
- wiki-graph.cjs
- plans.cjs
- spawn-command.ts
- ref_node_child_process
- session-context-file.ts
- unpublished-candidate.ts
- push-destination.ts
- lifecycle/contract.ts
- cms-handoff/ledger.ts
- recorded-gh-command.ts
- scan.ts
- session-scope.ts
- marker-correction.ts
- remove-candidate.ts
- source-review-boundary.ts
- route-activation.ts
- it-request.ts
- goal-reviews.ts
- trial-pr-edit.ts
- telemetry/report.ts
- refresh.cjs
- TicketJob
- bareSpans
- Execute
- work-results.ts
- common.cjs
- original-writer.ts
- observed.ts
- reconcile-merges.cjs
- owned-artifact.ts
- release-marker-policy.ts
- json-layers.ts
- discovery-recovery.ts
- CommandFailure
- closeout-supervision-proof.ts
- readArtifact
- bare-value.ts
- publisher/verify.ts
- detail-html.cjs
- DeploymentFence
- github-check-selection.ts
- commit-object.ts
- delivery-scratch.ts
- readiness/failed-check-diagnosis.ts
- record-push.ts
- retired-links.cjs
- OfficeConfigView.tsx
- HistoryRefusal
- resume-control.ts
- metadata-park-words.ts
- stop-reason.ts
- windowFor
- jira-attempts.ts
- validate_pr_body.cjs
- extract-worker.mjs
- session-coverage.ts
- SessionBridge
- extract-worker.mjs
- recover-read-only.ts
- command-registry.ts
- session-inventory-worker.ts
- repair-wait-cause.ts
- npm-proof.ts
- session-snapshot-cleanup.ts
- scheduled
- wait-idle.ts
- qa-plan-retry.ts
- slack-supersession.ts
- reuse-quality.mjs
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts
- projectData
- packed-consumer-pnpm.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 814 edges
2. `TicketJob` - 499 edges
3. `digest()` - 455 edges
4. `GitHubDelivery` - 273 edges
5. `command()` - 221 edges
6. `holdReason()` - 214 edges
7. `currentAssignment()` - 212 edges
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
- 2-file cycle: `server/delivery/recovery/marker/recheck.ts -> server/scheduling/requests.ts -> server/delivery/recovery/marker/recheck.ts`
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (236 total, 8 thin omitted)

### Community 0 - "project-graphql.ts"
Cohesion: 0.09
Nodes (55): recheckBasePreflight(), resolveLane(), cardsAtStatus(), cardStatus(), cardStatusFrom(), projectCards(), projectGraphql(), SelectedFieldValue (+47 more)

### Community 1 - "publish-pr.ts"
Cohesion: 0.04
Nodes (154): metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt(), reviewedDescription() (+146 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.03
Nodes (104): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity() (+96 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (161): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, Conversation() (+153 more)

### Community 4 - "link-draft-issue.ts"
Cohesion: 0.14
Nodes (22): CARD_STATUS_QUERY, BoardRecoveryConflict, boardRecoveryDraft(), savedPublication(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead() (+14 more)

### Community 5 - "agents.ts"
Cohesion: 0.05
Nodes (60): followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, canFileGithubIssue(), followupAction() (+52 more)

### Community 6 - "retired-completion.ts"
Cohesion: 0.08
Nodes (29): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+21 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (101): bindLegacyRetries(), LEGACY_LIMIT, nativeDeliveryResolved(), BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), suggestionInstruction() (+93 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.04
Nodes (117): jiraQueueProgress(), nextStage(), packageAgeDetail(), withoutPackageAgeDetail(), compareDeliveryJobs(), DeliveryProgress, JiraQueueProgress, matchesDeliveryVisit() (+109 more)

### Community 9 - "automation-merge.ts"
Cohesion: 0.16
Nodes (39): majorBranch(), openJobOwner(), observeAutomationConflict(), assertAutomationEffects(), guardBoardMerge(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge() (+31 more)

### Community 10 - "StageResult"
Cohesion: 0.04
Nodes (140): pendingQuotaBaseRecovery(), reviewedImplementer(), findingsBlock(), DECISION_KINDS, needsDecision(), RefusalPickupParkFailure, acceptConflictRepair(), APPROACH_GUARD_REJECTION (+132 more)

### Community 11 - "recovery-read-scope.ts"
Cohesion: 0.09
Nodes (50): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, currentGitHubProject(), currentGitHubSource() (+42 more)

### Community 12 - "metered-runner.ts"
Cohesion: 0.10
Nodes (37): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+29 more)

### Community 13 - "index.ts"
Cohesion: 0.07
Nodes (26): close(), config, itSpecialist, loadedRevision, offices, releaseLock, server, serviceHealth (+18 more)

### Community 14 - "park-writes.ts"
Cohesion: 0.07
Nodes (91): laneName(), movableLane(), moveLane(), ProjectCard, assertMayMutate(), advanceMetadataPark(), Parked, releaseWords() (+83 more)

### Community 15 - "routing.ts"
Cohesion: 0.09
Nodes (31): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription(), Subscription (+23 more)

### Community 16 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+44 more)

### Community 17 - "restart-writer.ts"
Cohesion: 0.08
Nodes (51): quotaEffects(), readQuotaEffects(), expiredRefusal(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts() (+43 more)

### Community 18 - "azure.ts"
Cohesion: 0.08
Nodes (43): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+35 more)

### Community 19 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 20 - "App.tsx"
Cohesion: 0.05
Nodes (66): createConversationDrafts(), BrainDrawer(), Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start() (+58 more)

### Community 21 - "MaintenanceRun"
Cohesion: 0.10
Nodes (38): currentOutbox(), admitRecheck(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions (+30 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (76): actionFacts(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+68 more)

### Community 23 - "index.tsx"
Cohesion: 0.04
Nodes (109): officeDate(), lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation() (+101 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (67): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+59 more)

### Community 25 - "deploy.ts"
Cohesion: 0.07
Nodes (67): StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option(), realMachine() (+59 more)

### Community 26 - "retrospective-subject.ts"
Cohesion: 0.06
Nodes (60): knowledgeActivity(), knowledgeActivityPage(), AssignmentHints, BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits() (+52 more)

### Community 27 - "process.ts"
Cohesion: 0.05
Nodes (95): [id, job, ...extra], project, displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison() (+87 more)

### Community 28 - ".save"
Cohesion: 0.06
Nodes (68): assignmentKnowledge(), authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile() (+60 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (52): [cmd,...rawArgs], AppTrialCommandIO, deployLockPath(), approvedReview(), approvedTargets(), checked(), digest, document (+44 more)

### Community 30 - "worker-runtime.ts"
Cohesion: 0.08
Nodes (34): candidateWorkspaceEnvironment(), assignmentLookups, LOCAL_BINDINGS, CODEX_DEFAULTS, CODEX_EFFORTS, ModelRoute, qaPolicyRoute(), resolveModelRoute() (+26 more)

### Community 31 - "vendor-issue.ts"
Cohesion: 0.07
Nodes (42): retryRead(), GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+34 more)

### Community 32 - "Role"
Cohesion: 0.10
Nodes (40): TeamView, Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+32 more)

### Community 33 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (70): admissible(), OWN_RECONCILIATION, STOPPED, canonical(), displayBySubject(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+62 more)

### Community 34 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (64): confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), dashboardBindings, finishedOwner(), settleCardAdds(), SettleInputs (+56 more)

### Community 35 - "digest"
Cohesion: 0.04
Nodes (129): readBoundRecovery(), readBoundResult(), inspect(), pendingQuotaWriter(), assertOriginal(), assertQuotaEffectsSettled(), recoverCompletedQuota(), assessDeliveryAuthority() (+121 more)

### Community 36 - "supplemental-assignment.ts"
Cohesion: 0.14
Nodes (41): assessMajor(), majorSeal(), pairedSelection(), previousQA(), requirePreviousTermination(), PairedQAError, materializePair(), claimSupplemental() (+33 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (71): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+63 more)

### Community 38 - "knowledge.ts"
Cohesion: 0.03
Nodes (137): assessLessonGap(), assessment, sentence, assessments(), forLesson(), assignmentQuery(), common, problems (+129 more)

### Community 39 - "evidence-digest.ts"
Cohesion: 0.44
Nodes (7): ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), RequirementPostimage

### Community 40 - "jira-azure/issue-publication.ts"
Cohesion: 0.11
Nodes (13): verifyFeatureEnhance(), JiraFeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText() (+5 more)

### Community 41 - "intent.ts"
Cohesion: 0.11
Nodes (26): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+18 more)

### Community 42 - "api-routes.ts"
Cohesion: 0.12
Nodes (31): respond(), implementationPreview(), implementationContinuationRoute(), goalHistory(), apiRoute(), deploymentFenceRoute(), officeConfigRoute(), preferencesRoute() (+23 more)

### Community 43 - "rate-limit-samples.ts"
Cohesion: 0.07
Nodes (24): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential (+16 more)

### Community 44 - "incidents.ts"
Cohesion: 0.07
Nodes (51): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), incidentId(), mailboxFreeze() (+43 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.08
Nodes (93): accounting, DeliverySubject, nonDelivery, originalReads, automaticPickupStatus(), createFeature(), approvedDelivery(), assertEnrollable() (+85 more)

### Community 46 - "offices.ts"
Cohesion: 0.06
Nodes (23): ConversationRetry, reconcileConversation(), QuestionNotifications, connectInitiative(), CommittedBrain, leadershipContext(), hasUnsavedOfficeMirror(), proposeOfficeLessons() (+15 more)

### Community 47 - "installation-token.ts"
Cohesion: 0.16
Nodes (16): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, fetchTransport(), HttpsTransport, InstallationToken (+8 more)

### Community 48 - "cx"
Cohesion: 0.08
Nodes (64): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+56 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (61): initiativePolicy, Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches(), improvementEligible() (+53 more)

### Community 50 - "shared.ts"
Cohesion: 0.04
Nodes (119): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), conversationResolved() (+111 more)

### Community 51 - "reconcileGitHubWrite"
Cohesion: 0.15
Nodes (25): disqualifiedPlacements, initialBacklogStatus(), boundDashboard(), dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue (+17 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.06
Nodes (76): capabilityBlockedReviews(), latestReviews(), decidedFor(), ActionFact, ActionStores, currentContract(), finding(), readback (+68 more)

### Community 54 - "pr-observation-shape.ts"
Cohesion: 0.13
Nodes (26): timeout, withGitHubOperation(), githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), ObservedPR (+18 more)

### Community 55 - "daily-cto.ts"
Cohesion: 0.04
Nodes (63): brainMaintenance(), PUBLICATION_EVIDENCE, expireLearningPackets(), packetReferences(), expireLessons(), expiring(), graduateLessons(), graduating() (+55 more)

### Community 56 - "ref_node_path"
Cohesion: 0.03
Nodes (240): closeoutReceipt(), Step, assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+232 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (40): qualify(), maintenancePolicies(), sourceReview(), BrainMaintenance, gateMark(), CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS (+32 more)

### Community 58 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (57): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+49 more)

### Community 60 - "investigations/ledger.ts"
Cohesion: 0.12
Nodes (34): acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+26 more)

### Community 61 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 62 - "bot-redo/reconcile.ts"
Cohesion: 0.07
Nodes (70): PinCourierCommitHeadMismatch, automationEffectsRefusal(), UnresolvedAutomationWrites, REBASE, rebaseArgs(), rebaseComment(), belongsTo(), matchesRedo() (+62 more)

### Community 63 - "source-review-evidence.ts"
Cohesion: 0.05
Nodes (86): original(), baseline, BaselineClaim, checkSourceComparison(), readRetainedSource(), IssueEvidence, issueLines(), matchesScannerObservation() (+78 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (53): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), jiraRepairable() (+45 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.08
Nodes (43): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+35 more)

### Community 66 - "provider-observation.ts"
Cohesion: 0.12
Nodes (26): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+18 more)

### Community 67 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (99): currentBoundWorker(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+91 more)

### Community 68 - "time-scope.ts"
Cohesion: 0.18
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+15 more)

### Community 69 - "coordination-pump.ts"
Cohesion: 0.09
Nodes (46): pendingCoveredBinding(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+38 more)

### Community 70 - "Store"
Cohesion: 0.04
Nodes (34): scheduledReconciliation(), featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), observeHelperGroups(), stopHelperGroups(), FeatureReviewRunner, stopReview() (+26 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.16
Nodes (28): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+20 more)

### Community 72 - "sanitize"
Cohesion: 0.06
Nodes (98): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+90 more)

### Community 73 - "observe-reservations.ts"
Cohesion: 0.07
Nodes (75): material(), reservationOutbox(), inheritedOverrides, inspectionEnv, inspectionOverrides(), failedTargetRun(), failing, passing (+67 more)

### Community 74 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (42): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), COVERING (+34 more)

### Community 76 - "assignment-prompt.ts"
Cohesion: 0.19
Nodes (13): concernsInvestigation(), assignmentSubject(), contextPacket(), assignmentPrompt(), duration(), projectContext(), PromptInput, timeBudget() (+5 more)

### Community 77 - "original-git.ts"
Cohesion: 0.13
Nodes (41): Classification, readSuffix(), fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+33 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.09
Nodes (41): vendorReadbackConversationHistory(), gateRegisteredDelivery(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership() (+33 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.07
Nodes (41): GitHubOperations, GitHubAppConfig, appCredential(), operatorRollbackCredential(), bound, GitHubIdentityRuntime, service, appToken() (+33 more)

### Community 80 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 81 - "repair.ts"
Cohesion: 0.16
Nodes (27): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, distinct() (+19 more)

### Community 82 - "tracking-issue.ts"
Cohesion: 0.08
Nodes (52): coveredIssueReadback(), closure(), comment(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue() (+44 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 84 - "Ticket"
Cohesion: 0.09
Nodes (37): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+29 more)

### Community 85 - "Execute"
Cohesion: 0.06
Nodes (73): Execute, readBackOrThrow(), adoptDependabot(), alertScanHealth(), Attempt, beginAlertScan(), History, observations (+65 more)

### Community 86 - "ref_node_crypto"
Cohesion: 0.07
Nodes (80): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+72 more)

### Community 87 - "coordination-tick.ts"
Cohesion: 0.13
Nodes (24): reconcileNoticeConfirmations(), interruptAdoptions(), dependencyCompletionKey(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched() (+16 more)

### Community 88 - "accessibility-sources.ts"
Cohesion: 0.12
Nodes (28): actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue(), noImpact (+20 more)

### Community 89 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (26): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+18 more)

### Community 90 - "team-conversation-pump.ts"
Cohesion: 0.11
Nodes (36): assertConversationReadback(), consultDeliveryTeam(), validateDiscussionHelp(), queueAnsweredRecheck(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs() (+28 more)

### Community 91 - ".getEffect"
Cohesion: 0.10
Nodes (61): assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold, CheckoutSource, CurrentOwner, recordCheckoutHold(), checkCompetingCheckout() (+53 more)

### Community 92 - "qa-diagnostics.ts"
Cohesion: 0.14
Nodes (24): Candidate, ancestry, deferred, nodeCases(), observedCases(), pass, plan, position (+16 more)

### Community 93 - "read-only-stop.ts"
Cohesion: 0.07
Nodes (47): nextAttemptAt(), rerunsInterruptedQA(), officeRefusedQA(), consecutiveReadOnlyStops(), readOnlyFailure(), readOnlyStop(), readOnlyStopBlocker(), readOnlyStopReason() (+39 more)

### Community 94 - "trial-comment.ts"
Cohesion: 0.18
Nodes (27): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+19 more)

### Community 95 - "ticket-evidence.ts"
Cohesion: 0.16
Nodes (20): assetDownloader(), attachmentKind(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment, EvidenceReadContext (+12 more)

### Community 96 - "time-ledger.ts"
Cohesion: 0.20
Nodes (20): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Board, boardHours(), coverageSeconds(), fullReceipt() (+12 more)

### Community 97 - "projects.ts"
Cohesion: 0.05
Nodes (73): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+65 more)

### Community 98 - "EffectIntent"
Cohesion: 0.11
Nodes (24): HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard(), NOT_LANDED_SETTLE_MS, settleNotLanded(), CARD_ADD_RETRY_MS, cardAdd() (+16 more)

### Community 99 - ".emit"
Cohesion: 0.09
Nodes (39): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), admitPublisherRecovery(), requeueWaitedImplement(), enqueueMarkerReview() (+31 more)

### Community 100 - "coordination.ts"
Cohesion: 0.05
Nodes (32): savePickup(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainResult, brainResultStop(), GateMark, MAX_START_RETRIES, neverStarted() (+24 more)

### Community 101 - "notifications.ts"
Cohesion: 0.05
Nodes (52): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+44 more)

### Community 102 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 103 - "store.ts"
Cohesion: 0.04
Nodes (63): ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait(), Read (+55 more)

### Community 104 - "handsOff"
Cohesion: 0.07
Nodes (89): refreshBacklogPromotionOutbox(), currentCheckoutOwner(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker() (+81 more)

### Community 105 - "deploy-plan.ts"
Cohesion: 0.08
Nodes (47): runningRevision(), runningRevision(), DATA, ROOT, Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision() (+39 more)

### Community 106 - "assignment-poll-interval.ts"
Cohesion: 0.14
Nodes (19): defaultPickupStatus(), closingPull(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner() (+11 more)

### Community 107 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (46): projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold, inventory(), priorCase() (+38 more)

### Community 108 - "continue-ownership-read.ts"
Cohesion: 0.17
Nodes (18): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+10 more)

### Community 109 - "trial-packet.ts"
Cohesion: 0.09
Nodes (31): QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision, approvedEntry(), AppTrialPacket (+23 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "sign-in-unpark.ts"
Cohesion: 0.10
Nodes (31): MAX_SIGN_IN_UNPARKS, waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), confirmSetupStopCap() (+23 more)

### Community 112 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 113 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 114 - "ref_zod"
Cohesion: 0.08
Nodes (51): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+43 more)

### Community 115 - "publish-refresh.cjs"
Cohesion: 0.20
Nodes (8): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), readRefreshPR(), mergeCheckState(), required

### Community 116 - "service-health.ts"
Cohesion: 0.07
Nodes (44): replacedReadback(), providerFailure(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, recoveryHeld(), recoveryWait() (+36 more)

### Community 117 - "unsettledEffects"
Cohesion: 0.21
Nodes (19): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+11 more)

### Community 118 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 119 - "retry-binding.ts"
Cohesion: 0.18
Nodes (20): iso(), planDeliveryRetry(), bindRetry(), freshRetry(), inScope(), queuedDetail(), scopedRetry(), withdrawRetry() (+12 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "pilot-delivery.ts"
Cohesion: 0.13
Nodes (29): bindDelivery(), featureEffectGate(), discoveryPrompt(), planPrompt(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate() (+21 more)

### Community 122 - "retire-backlogged.ts"
Cohesion: 0.15
Nodes (19): requeueSpentPreflight(), hasLaneEffect(), readBackLegacyLane(), Route, initialManualStart(), busy(), placedAfterStop(), requeueReturned() (+11 more)

### Community 123 - "draft-provenance.ts"
Cohesion: 0.18
Nodes (19): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+11 more)

### Community 124 - "workflow-log/capture.ts"
Cohesion: 0.09
Nodes (36): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+28 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 126 - "run-accounting.ts"
Cohesion: 0.06
Nodes (61): BoundedRead, backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout, CodexTokens, FIELDS (+53 more)

### Community 127 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (35): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+27 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "jira-stage.ts"
Cohesion: 0.06
Nodes (53): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, PICKUP_CHAT, PickupSchema (+45 more)

### Community 131 - "app-config.ts"
Cohesion: 0.27
Nodes (16): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+8 more)

### Community 132 - "ITDeskBlockers.tsx"
Cohesion: 0.13
Nodes (22): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason() (+14 more)

### Community 133 - "follow-up-tools.ts"
Cohesion: 0.15
Nodes (21): cardSchema, commentSchema, followUpReceipt(), FollowUpReceipt, followUpWrite(), FollowUpWrite, id, providerId (+13 more)

### Community 134 - "delivery-progress.ts"
Cohesion: 0.19
Nodes (17): ChangeReader, description(), pendingDeliveryChange(), PendingIntent, Row, failedLookup(), stopInstruction(), Stopped (+9 more)

### Community 135 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (39): args, build, buildDisplay, confirmed, TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable() (+31 more)

### Community 136 - "observe-prs.ts"
Cohesion: 0.22
Nodes (18): resumeProviderReviews(), observeFailedMergeChecks(), observe(), checksReadAgain(), applyReviewWait(), executing(), readReviewWait(), ReviewWait (+10 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, LiveSession, ContextThread (+10 more)

### Community 138 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+2 more)

### Community 139 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 140 - "delivery-evidence.ts"
Cohesion: 0.20
Nodes (19): activationContext(), bindDeliveryRequest(), currentQASelection(), deliveryEvidence(), directStage(), exactRequestVisit(), hasNativeVisit(), matchesClaim() (+11 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 142 - "draft-retry.ts"
Cohesion: 0.19
Nodes (15): draftStoppedByInvestigation(), isInvestigationClaim(), BOARD_STOP, boardOnly(), DraftAdmission, draftRetryAdmission(), NOT_AT_TARGET, ref() (+7 more)

### Community 143 - "hours-history.ts"
Cohesion: 0.10
Nodes (34): Finding, Attempt, spentHours(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection(), Attempt (+26 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.13
Nodes (33): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+25 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "work.ts"
Cohesion: 0.07
Nodes (40): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+32 more)

### Community 147 - "store/effects.ts"
Cohesion: 0.12
Nodes (27): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+19 more)

### Community 148 - "features.ts"
Cohesion: 0.08
Nodes (41): FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+33 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 151 - "board-preflight.ts"
Cohesion: 0.10
Nodes (63): hasOrdinaryLaneWrite(), ordinaryLaneWrite(), laneEffectKey(), readStatusEffect(), hasStatusWriteReceipt(), StatusTarget, restoreBlockedDecision(), blockEffects() (+55 more)

### Community 152 - "pre-tool-vendor-proof.ts"
Cohesion: 0.08
Nodes (50): ProducedIssue, captureFollowUpFailure(), missingFollowUpReport(), originalFollowUp(), check(), requireEvidence(), historicalApprovals, HistoricalCommandPair (+42 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 154 - "covered-alert/observe.ts"
Cohesion: 0.06
Nodes (70): recordCandidateCleanup(), maintenanceCandidate(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), cleanupDue(), retryCandidateCleanup() (+62 more)

### Community 155 - "retire-bot-closed-pr.ts"
Cohesion: 0.18
Nodes (15): deliveryHumanHeld(), botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+7 more)

### Community 156 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (36): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns(), includeBody() (+28 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "workflow-audit/audit.ts"
Cohesion: 0.05
Nodes (72): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+64 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.11
Nodes (24): ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline(), exitFailure() (+16 more)

### Community 163 - "ref_node_child_process"
Cohesion: 0.12
Nodes (12): file, folder, logs, root, { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody() (+4 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 165 - "unpublished-candidate.ts"
Cohesion: 0.20
Nodes (12): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), CheckoutMismatch (+4 more)

### Community 166 - "push-destination.ts"
Cohesion: 0.22
Nodes (11): KeychainKeySource, Execute, keychainKeySource(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 167 - "lifecycle/contract.ts"
Cohesion: 0.22
Nodes (13): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+5 more)

### Community 168 - "cms-handoff/ledger.ts"
Cohesion: 0.17
Nodes (19): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+11 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 172 - "marker-correction.ts"
Cohesion: 0.09
Nodes (51): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+43 more)

### Community 173 - "remove-candidate.ts"
Cohesion: 0.13
Nodes (31): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+23 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.20
Nodes (17): sourceGap, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget() (+9 more)

### Community 175 - "route-activation.ts"
Cohesion: 0.09
Nodes (44): ActiveEntry, RouteEntry, prEditProofRefusal(), appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+36 more)

### Community 176 - "it-request.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 177 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (21): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+13 more)

### Community 178 - "trial-pr-edit.ts"
Cohesion: 0.12
Nodes (40): bindEditPacket(), editPatchTarget(), editPreState(), assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork() (+32 more)

### Community 179 - "telemetry/report.ts"
Cohesion: 0.21
Nodes (16): TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 180 - "refresh.cjs"
Cohesion: 0.24
Nodes (13): writeDetailHtml(), changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { appendFileSync, readFileSync }, { execFileSync } (+5 more)

### Community 181 - "TicketJob"
Cohesion: 0.03
Nodes (175): BasePreflightBoardRetry, Execute, installDependencies(), major(), removeAdoptedClone(), AttestedCloseoutWait, harnessCloseout(), verifyMergeActions() (+167 more)

### Community 182 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 183 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 184 - "work-results.ts"
Cohesion: 0.10
Nodes (35): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+27 more)

### Community 185 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 186 - "original-writer.ts"
Cohesion: 0.21
Nodes (13): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, originalWriterPull(), readOriginalWriter(), inventory() (+5 more)

### Community 187 - "observed.ts"
Cohesion: 0.05
Nodes (78): commit(), positiveProviderId(), workflowComparison(), knowledgeChatPrompt(), chatRecords(), confirmedBy(), lessonInProject(), retainLesson() (+70 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "owned-artifact.ts"
Cohesion: 0.12
Nodes (25): ghConfigIsCurrent(), digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject() (+17 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 192 - "discovery-recovery.ts"
Cohesion: 0.26
Nodes (11): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership, rawHash() (+3 more)

### Community 193 - "CommandFailure"
Cohesion: 0.36
Nodes (8): HarnessControl, withHarnessWork(), Outcome, PairedControl, pairedStage, withPairedWork(), CommandFailure, recordWorkerFailure()

### Community 194 - "closeout-supervision-proof.ts"
Cohesion: 0.23
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+3 more)

### Community 195 - "readArtifact"
Cohesion: 0.08
Nodes (37): scratchInstructions(), APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+29 more)

### Community 196 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 197 - "publisher/verify.ts"
Cohesion: 0.08
Nodes (52): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard() (+44 more)

### Community 198 - "detail-html.cjs"
Cohesion: 0.25
Nodes (5): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), createDetailIndex()

### Community 199 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+2 more)

### Community 200 - "github-check-selection.ts"
Cohesion: 0.11
Nodes (38): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+30 more)

### Community 201 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 202 - "delivery-scratch.ts"
Cohesion: 0.25
Nodes (14): cleanOne(), cleanupDeliveryScratch(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry (+6 more)

### Community 203 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.14
Nodes (29): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), completedPredecessors(), decodeYaml(), nativePredecessors() (+21 more)

### Community 204 - "record-push.ts"
Cohesion: 0.29
Nodes (7): pushArguments(), Candidate, recordedPush(), assertPushCredential(), Execute, assertBoundPushDestination(), currentWriteCredential()

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 207 - "HistoryRefusal"
Cohesion: 0.07
Nodes (61): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+53 more)

### Community 208 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 209 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 210 - "stop-reason.ts"
Cohesion: 0.29
Nodes (7): SourceClosed, classifyStop(), Counts, planningCheck, planningHold, stopReason(), recordDeclineStop()

### Community 211 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 212 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+1 more)

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 218 - "recover-read-only.ts"
Cohesion: 0.62
Nodes (6): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single()

### Community 219 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 220 - "session-inventory-worker.ts"
Cohesion: 0.32
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 221 - "repair-wait-cause.ts"
Cohesion: 0.33
Nodes (5): REPLACED, explanation(), LABELS, stoppedReason(), BlockedCause

### Community 222 - "npm-proof.ts"
Cohesion: 0.33
Nodes (3): Fetch, NpmPublication, statementSchema

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 224 - "scheduled"
Cohesion: 0.48
Nodes (7): interval(), runEvidence(), earlier(), runKey(), scheduled(), lineage(), root()

### Community 225 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 228 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 234 - "projectData"
Cohesion: 0.50
Nodes (3): project, [projectId, jobId, ...extra], projectData()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `project-graphql.ts`, `publish-pr.ts`, `link-draft-issue.ts`, `agents.ts`, `retired-completion.ts`, `run-retrospective.ts`, `automation-merge.ts`, `StageResult`, `park-writes.ts`, `routing.ts`, `blocker-followups.ts`, `restart-writer.ts`, `azure.ts`, `MaintenanceRun`, `incidents/routes.ts`, `ref_node_fs`, `deploy.ts`, `retrospective-subject.ts`, `process.ts`, `.save`, `worker-runtime.ts`, `vendor-issue.ts`, `Role`, `resume-arrivals.ts`, `assignment-poll.ts`, `digest`, `supplemental-assignment.ts`, `ref_node_sqlite`, `knowledge.ts`, `jira-azure/issue-publication.ts`, `intent.ts`, `api-routes.ts`, `scheduled-captures.ts`, `offices.ts`, `admit-improvement.ts`, `shared.ts`, `reconcileGitHubWrite`, `stopped-record.ts`, `daily-cto.ts`, `ref_node_path`, `maintenance/maintenance.ts`, `cms-handoff/capture.ts`, `investigations/ledger.ts`, `bot-redo/reconcile.ts`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `provider-observation.ts`, `accept-stage-result.ts`, `time-scope.ts`, `coordination-pump.ts`, `delivery-retry.ts`, `sanitize`, `observe-reservations.ts`, `run.ts`, `judge-resumes.ts`, `assignment-prompt.ts`, `original-git.ts`, `scheduled-work.ts`, `write-boundary.ts`, `tracking-issue.ts`, `promotion-pr.ts`, `Ticket`, `Execute`, `ref_node_crypto`, `coordination-tick.ts`, `accessibility-sources.ts`, `team-conversation-pump.ts`, `.getEffect`, `read-only-stop.ts`, `trial-comment.ts`, `ticket-evidence.ts`, `time-ledger.ts`, `projects.ts`, `EffectIntent`, `.emit`, `coordination.ts`, `notifications.ts`, `store.ts`, `handsOff`, `assignment-poll-interval.ts`, `failed-native-archive.ts`, `continue-ownership-read.ts`, `trial-packet.ts`, `sign-in-unpark.ts`, `indeterminate`, `owner-merged-stopped.ts`, `service-health.ts`, `unsettledEffects`, `retry-binding.ts`, `pilot-delivery.ts`, `retire-backlogged.ts`, `draft-provenance.ts`, `workflow-log/capture.ts`, `observe-github-merges.ts`, `run-accounting.ts`, `conversations/conversations.ts`, `jira-stage.ts`, `ITDeskBlockers.tsx`, `delivery-progress.ts`, `dependabot-tracker-timeline.ts`, `delivery-evidence.ts`, `session-bridge.ts`, `draft-retry.ts`, `hours-history.ts`, `cost-ledger.ts`, `store/effects.ts`, `board-preflight.ts`, `pre-tool-vendor-proof.ts`, `covered-alert/observe.ts`, `retire-bot-closed-pr.ts`, `poll-timings.ts`, `pr-observation-graphql.ts`, `workflow-audit/audit.ts`, `unpublished-candidate.ts`, `cms-handoff/ledger.ts`, `marker-correction.ts`, `remove-candidate.ts`, `source-review-boundary.ts`, `route-activation.ts`, `it-request.ts`, `goal-reviews.ts`, `trial-pr-edit.ts`, `TicketJob`, `Execute`, `original-writer.ts`, `observed.ts`, `owned-artifact.ts`, `discovery-recovery.ts`, `CommandFailure`, `closeout-supervision-proof.ts`, `readArtifact`, `publisher/verify.ts`, `delivery-scratch.ts`, `readiness/failed-check-diagnosis.ts`, `record-push.ts`, `HistoryRefusal`, `jira-attempts.ts`, `SessionBridge`, `recover-read-only.ts`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09333333333333334 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `project-graphql.ts`, `publish-pr.ts`, `follow-up-tools.ts`, `retired-completion.ts`, `observe-prs.ts`, `automation-merge.ts`, `StageResult`, `delivery-evidence.ts`, `park-writes.ts`, `restart-writer.ts`, `store/effects.ts`, `MaintenanceRun`, `board-preflight.ts`, `pre-tool-vendor-proof.ts`, `covered-alert/observe.ts`, `worker-runtime.ts`, `workflow-audit/audit.ts`, `resume-arrivals.ts`, `assignment-poll.ts`, `supplemental-assignment.ts`, `unpublished-candidate.ts`, `ref_node_sqlite`, `knowledge.ts`, `cms-handoff/ledger.ts`, `intent.ts`, `marker-correction.ts`, `scheduled-captures.ts`, `remove-candidate.ts`, `shared.ts`, `trial-pr-edit.ts`, `TicketJob`, `ref_node_path`, `original-writer.ts`, `observed.ts`, `release-marker-policy.ts`, `source-review-evidence.ts`, `closeout-supervision-proof.ts`, `accept-stage-result.ts`, `readArtifact`, `publisher/verify.ts`, `github-check-selection.ts`, `sanitize`, `record-push.ts`, `tracking-issue.ts`, `Execute`, `recover-read-only.ts`, `.emit`, `store.ts`, `failed-native-archive.ts`, `continue-ownership-read.ts`, `trial-packet.ts`, `unsettledEffects`, `draft-provenance.ts`, `conversations/conversations.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `publish-pr.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0365594513667536 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `project-graphql.ts`, `publish-pr.ts`, `officeTime`, `link-draft-issue.ts`, `delivery-progress.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `automation-merge.ts`, `StageResult`, `recovery-read-scope.ts`, `observe-prs.ts`, `delivery-evidence.ts`, `draft-retry.ts`, `park-writes.ts`, `routing.ts`, `restart-writer.ts`, `MaintenanceRun`, `board-preflight.ts`, `covered-alert/observe.ts`, `retire-bot-closed-pr.ts`, `retrospective-subject.ts`, `workflow-audit/audit.ts`, `Role`, `resume-arrivals.ts`, `assignment-poll.ts`, `digest`, `supplemental-assignment.ts`, `unpublished-candidate.ts`, `scan.ts`, `marker-correction.ts`, `remove-candidate.ts`, `scheduled-captures.ts`, `shared.ts`, `stopped-record.ts`, `ref_node_path`, `original-writer.ts`, `bot-redo/reconcile.ts`, `discovery-recovery.ts`, `CommandFailure`, `closeout-supervision-proof.ts`, `accept-stage-result.ts`, `readArtifact`, `publisher/verify.ts`, `coordination-pump.ts`, `delivery-retry.ts`, `github-check-selection.ts`, `observe-reservations.ts`, `delivery-scratch.ts`, `readiness/failed-check-diagnosis.ts`, `record-push.ts`, `original-git.ts`, `sanitize`, `HistoryRefusal`, `scheduled-work.ts`, `stop-reason.ts`, `tracking-issue.ts`, `Execute`, `coordination-tick.ts`, `team-conversation-pump.ts`, `.getEffect`, `trial-comment.ts`, `Store`, `EffectIntent`, `handsOff`, `assignment-poll-interval.ts`, `sign-in-unpark.ts`, `owner-merged-stopped.ts`, `service-health.ts`, `unsettledEffects`, `retry-binding.ts`, `pilot-delivery.ts`, `retire-backlogged.ts`, `draft-provenance.ts`, `workflow-log/capture.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.032895267274046604 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.046079524340393904 - nodes in this community are weakly interconnected._