# Graph Report - the-office  (2026-12-30)

## Corpus Check
- 2077 files · ~970,428 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11608 nodes · 56013 edges · 219 communities (210 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1594 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `96a99cab`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- retired-checkout.ts
- TicketJob
- ref_react
- officeTime
- unsettledEffects
- agents.ts
- action-facts.ts
- run-retrospective.ts
- resume-arrivals.ts
- automation-merge.ts
- writer-handoff.ts
- recovery-read-report.ts
- metered-runner.ts
- index.ts
- metadata-recheck-cards.ts
- restart-writer.ts
- blocker-followups.ts
- reconcileGitHubWrite
- OfficeProject
- security.ts
- App.tsx
- outbox.ts
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- knowledge.ts
- display-check.ts
- .save
- review-dependencies.ts
- worker-runtime.ts
- github/issue-publication.ts
- OrgChart.tsx
- ref_node_crypto
- assignment-poll.ts
- .activeClaims
- supplemental-assignment.ts
- ref_node_sqlite
- lesson-selection.ts
- notifications.ts
- jira-azure/issue-publication.ts
- intent.ts
- brain/reader.ts
- rate-limit-samples.ts
- incidents.ts
- scheduled-captures.ts
- Offices
- identity-runtime.ts
- cx
- admit-improvement.ts
- shared.ts
- wiki-check.ts
- credential-spans.ts
- stopped-record.ts
- goal-evidence.ts
- daily-cto.ts
- Store
- maintenance/maintenance.ts
- refresh-issue-state.cjs
- ref_zod
- investigations/ledger.ts
- pre-push-boundary.ts
- bot-redo/reconcile.ts
- source-review-evidence.ts
- ticket-stage-runner.ts
- jira-time.ts
- config.ts
- owner-completion/decision.ts
- time-scope.ts
- coordination.ts
- scheduler.ts
- delivery-retry.ts
- sanitize
- observe-reservations.ts
- constellation-runtime.ts
- judge-resumes.ts
- delivery-task.ts
- original-git.ts
- scheduled-work.ts
- GitHubOperations
- unsent-time.ts
- repair.ts
- eligibility.ts
- promotion-pr.ts
- Ticket
- Execute
- features.ts
- Engine
- accessibility-sources.ts
- change-scope.ts
- Conversation.tsx
- .getEffect
- CommandFailure
- read-only-stop.ts
- proof-comment.ts
- ticket-evidence.ts
- features/commands.ts
- local-config.ts
- service-health.ts
- cms-handoff/ledger.ts
- brain/brain-maintenance.ts
- conversations/slack.ts
- preferences-store.ts
- state-parts.ts
- backlog-promotion.ts
- deploy-plan.ts
- MaintenanceRun
- failed-native-archive.ts
- .emit
- return-to-pickup.ts
- snapshot-stores.ts
- sign-in-unpark.ts
- indeterminate
- Outbox.tsx
- deploy-command.ts
- canonical
- http/context.ts
- telemetry/report.ts
- on-merge-sync.cjs
- retire-backlogged.ts
- merge-wiki-sync.cjs
- enrollment-gate.ts
- detail-html.cjs
- source-comparison-packet.ts
- transport.ts
- observe-github-merges.ts
- run-accounting.ts
- conversations/conversations.ts
- RecoveryReadEvidence
- audit-plan-candidates.cjs
- github.ts
- app-config.ts
- ITDeskBlockers.tsx
- follow-up-tools.ts
- claude-session-context.ts
- TelemetryPanel.tsx
- owner-merged-stopped.ts
- session-context-client.ts
- history-archive.ts
- compare-handoffs.ts
- currentAssignment
- session-bridge.ts
- saved-completion.ts
- hours-history.ts
- cost-ledger.ts
- archive-plan.cjs
- work.ts
- pr-metadata.ts
- QuestionStepper.tsx
- session-context-file.ts
- session-coverage.ts
- activeEffectId
- pre-tool-vendor-proof.ts
- harness-baseline.ts
- covered-alert/observe.ts
- publisher-wait.ts
- poll-timings.ts
- pr-observation-graphql.ts
- routing.cjs
- workflow-audit/audit.ts
- wiki-graph.cjs
- plans.cjs
- spawn-command.ts
- ref_node_child_process
- session-context-file.ts
- GitHubDelivery
- scoped-reads.ts
- salvage-worktree.ts
- restoreInPlace
- recorded-gh-command.ts
- scan.ts
- session-scope.ts
- release-marker-stop.ts
- remove-candidate.ts
- source-review-boundary.ts
- write-boundary.ts
- it-request.ts
- schema-refusal.ts
- trial-pr-edit.ts
- FeatureWorkflow
- publish-refresh.cjs
- github-delivery.ts
- evidence-text.ts
- history-budget.ts
- work-results.ts
- common.cjs
- excerpts.ts
- offices.ts
- reconcile-merges.cjs
- release-marker-policy.ts
- track-alerts.ts
- retry-publication.ts
- DeploymentFence
- observe-prs.ts
- delivery-scratch.ts
- readiness/failed-check-diagnosis.ts
- retired-links.cjs
- OfficeConfigView.tsx
- HistoryRefusal
- resume-control.ts
- metadata-park-words.ts
- holdReason
- validate_pr_body.cjs
- extract-worker.mjs
- extract-worker.mjs
- process.ts
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- checkout-status.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts
- packed-consumer-pnpm.ts
- projects.ts
- create-candidate.ts
- validate_wiki_pr_body.cjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 820 edges
2. `TicketJob` - 503 edges
3. `digest()` - 468 edges
4. `GitHubDelivery` - 274 edges
5. `command()` - 221 edges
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
- 2-file cycle: `server/delivery/recovery/marker/recheck.ts -> server/scheduling/requests.ts -> server/delivery/recovery/marker/recheck.ts`
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (219 total, 9 thin omitted)

### Community 0 - "retired-checkout.ts"
Cohesion: 0.33
Nodes (11): recordCandidateCleanup(), maintenanceCandidate(), CandidateRemoval, notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), cleanupDue() (+3 more)

### Community 1 - "TicketJob"
Cohesion: 0.04
Nodes (145): retryRead(), runHarnessStage(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt() (+137 more)

### Community 2 - "ref_react"
Cohesion: 0.06
Nodes (70): KnowledgeActivity, KnowledgeEdge, KnowledgeNode, ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview() (+62 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (135): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+127 more)

### Community 4 - "unsettledEffects"
Cohesion: 0.04
Nodes (108): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+100 more)

### Community 5 - "agents.ts"
Cohesion: 0.03
Nodes (116): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP (+108 more)

### Community 6 - "action-facts.ts"
Cohesion: 0.08
Nodes (32): ActionFact, ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+24 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (115): bindLegacyRetries(), LEGACY_LIMIT, reportTicket(), BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion() (+107 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (96): jiraQueueProgress(), nextStage(), deliveryProgress(), verifiedCloseout(), failedCheckUrl(), compareDeliveryJobs(), DeliveryProgress, deliveryRoles (+88 more)

### Community 9 - "automation-merge.ts"
Cohesion: 0.14
Nodes (41): majorBranch(), shown(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), currentMergeChecks() (+33 more)

### Community 10 - "writer-handoff.ts"
Cohesion: 0.07
Nodes (67): reviewedImplementer(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, storeReviewBytes(), verifyReviewBytes(), artifactSchema (+59 more)

### Community 11 - "recovery-read-report.ts"
Cohesion: 0.10
Nodes (28): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+20 more)

### Community 12 - "metered-runner.ts"
Cohesion: 0.09
Nodes (39): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+31 more)

### Community 13 - "index.ts"
Cohesion: 0.06
Nodes (55): assertQuestionVisibility(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+47 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (84): effectIdGuard(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+76 more)

### Community 15 - "restart-writer.ts"
Cohesion: 0.05
Nodes (65): quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaObserver(), quotaOriginal(), originalQuotaReceipts(), outputs, readWriterReceipts() (+57 more)

### Community 16 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), handoffReceipt() (+47 more)

### Community 17 - "reconcileGitHubWrite"
Cohesion: 0.07
Nodes (62): coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue() (+54 more)

### Community 18 - "OfficeProject"
Cohesion: 0.09
Nodes (38): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+30 more)

### Community 19 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 20 - "App.tsx"
Cohesion: 0.04
Nodes (84): createConversationDrafts(), outboxSummary(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context (+76 more)

### Community 21 - "outbox.ts"
Cohesion: 0.08
Nodes (44): capabilityBlockedReviews(), latestReviews(), currentOutbox(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, deliveryStopKind(), projectOutbox() (+36 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (58): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+50 more)

### Community 23 - "index.tsx"
Cohesion: 0.06
Nodes (84): lessonDecisionState(), OutboxLessonDecision(), authors, LinkedFeatures(), BrainSuggestions(), save(), Page, ratings (+76 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.06
Nodes (83): NOT_LANDED_SETTLE_MS, settleNotLanded(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+75 more)

### Community 25 - "deploy.ts"
Cohesion: 0.07
Nodes (56): DATA, StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+48 more)

### Community 26 - "knowledge.ts"
Cohesion: 0.04
Nodes (81): brainMaintenance(), PUBLICATION_EVIDENCE, BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap() (+73 more)

### Community 27 - "display-check.ts"
Cohesion: 0.08
Nodes (47): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+39 more)

### Community 28 - ".save"
Cohesion: 0.07
Nodes (62): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+54 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.06
Nodes (64): [cmd,...rawArgs], AppTrialCommandIO, record(), INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath() (+56 more)

### Community 30 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (54): candidateWorkspaceEnvironment(), concernsInvestigation(), assignmentSubject(), prepareExposure(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief (+46 more)

### Community 31 - "github/issue-publication.ts"
Cohesion: 0.06
Nodes (49): featureById(), GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+41 more)

### Community 32 - "OrgChart.tsx"
Cohesion: 0.12
Nodes (33): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+25 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.10
Nodes (67): restartStoppedWriters(), unchangedSinceAccepted(), ReleasedBy, canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility (+59 more)

### Community 34 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (63): confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), adoptDependencyBot(), autoAdopts(), openPullInventory() (+55 more)

### Community 35 - ".activeClaims"
Cohesion: 0.04
Nodes (138): readBoundRecovery(), readBoundResult(), inspect(), assertOriginal(), assertQuotaEffectsSettled(), ClaimStore, originalClaimIds(), originalClaims() (+130 more)

### Community 36 - "supplemental-assignment.ts"
Cohesion: 0.15
Nodes (42): assessMajor(), Candidate, majorEvidence(), majorNext(), majorSeal(), Step, previousQA(), requirePreviousTermination() (+34 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (67): project, [projectId, jobId, ...extra], assessmentSubject(), privateInventory(), projectData(), backupDependencies(), RecoveryDependency, backupObserver() (+59 more)

### Community 38 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (58): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+50 more)

### Community 39 - "notifications.ts"
Cohesion: 0.08
Nodes (32): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+24 more)

### Community 40 - "jira-azure/issue-publication.ts"
Cohesion: 0.12
Nodes (13): JiraFeaturePublisher, FeatureError, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText() (+5 more)

### Community 41 - "intent.ts"
Cohesion: 0.07
Nodes (44): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+36 more)

### Community 42 - "brain/reader.ts"
Cohesion: 0.10
Nodes (18): knowledgeActivity(), knowledgeActivityPage(), BrainGraph, BrainReader, CommittedBrain, GraphNode, GraphPage, hash (+10 more)

### Community 43 - "rate-limit-samples.ts"
Cohesion: 0.09
Nodes (19): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, WriteCredential, AuthenticationCounters (+11 more)

### Community 44 - "incidents.ts"
Cohesion: 0.09
Nodes (41): attributedRecords(), foldsItsRun(), ObservedIncident, ObservedSubject, incidentId(), details(), frozenKey(), planSync() (+33 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (55): admissionBlocker(), intakeControls(), automaticPickupStatus(), promotionWait(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal() (+47 more)

### Community 46 - "Offices"
Cohesion: 0.14
Nodes (7): QuestionNotifications, LANES, connectInitiative(), deliveryTeamQueue(), officeDiagnostics(), Offices, presentDeliveryJob()

### Community 47 - "identity-runtime.ts"
Cohesion: 0.06
Nodes (43): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), assignableUsers() (+35 more)

### Community 48 - "cx"
Cohesion: 0.07
Nodes (64): labels, toolActivity(), workerActivity(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark() (+56 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (83): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+75 more)

### Community 50 - "shared.ts"
Cohesion: 0.06
Nodes (71): githubProgressAction(), timeout, firstGitHubMailbox(), openActions(), label(), newerThan(), observed(), pendingBuildTimings() (+63 more)

### Community 51 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.06
Nodes (68): deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), groupCandidates(), expectedWait(), StopFacts, digest(), fingerprint() (+60 more)

### Community 54 - "goal-evidence.ts"
Cohesion: 0.25
Nodes (11): githubPRDescription(), closingDirectives(), restPR(), azureGoalFacts(), azurePRDescription(), boundedEvidence(), collectAzureGoalDocuments(), EvidenceStore (+3 more)

### Community 55 - "daily-cto.ts"
Cohesion: 0.03
Nodes (99): deliveryMetrics(), median(), leadershipContext(), expireLearningPackets(), packetReferences(), learningMetrics(), expireLessons(), expiring() (+91 more)

### Community 56 - "Store"
Cohesion: 0.02
Nodes (333): ConversationRetry, actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessOriginal() (+325 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (34): captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+26 more)

### Community 58 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 59 - "ref_zod"
Cohesion: 0.05
Nodes (61): commit, comparison, sha, artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry (+53 more)

### Community 60 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (66): ctoInputIdentityMatches(), ctoInputRecovered(), failureOutranks(), acceptedCompletionResolution(), APPROVED_REFUSAL, INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates() (+58 more)

### Community 61 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 62 - "bot-redo/reconcile.ts"
Cohesion: 0.06
Nodes (78): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), pinCourierAccount(), botAccount(), LABEL, readBotClosure() (+70 more)

### Community 63 - "source-review-evidence.ts"
Cohesion: 0.09
Nodes (41): readRetainedSource(), checkedScope, compareSource(), comparison, descriptor(), immutablePublisherEdition(), parsedDocument, proofMethod (+33 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (62): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+54 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.07
Nodes (49): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+41 more)

### Community 66 - "config.ts"
Cohesion: 0.08
Nodes (57): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), document(), featureRoot(), DiscoverySchema, FeatureCommandSchema (+49 more)

### Community 67 - "owner-completion/decision.ts"
Cohesion: 0.18
Nodes (20): clearPlanningOwner(), protectedPlanning(), closedPublication(), closingMerge(), latestClosure(), completedClosure(), confirmable(), decideClosedJob() (+12 more)

### Community 68 - "time-scope.ts"
Cohesion: 0.20
Nodes (20): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+12 more)

### Community 69 - "coordination.ts"
Cohesion: 0.05
Nodes (68): reconcileNoticeConfirmations(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState() (+60 more)

### Community 70 - "scheduler.ts"
Cohesion: 0.14
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (70): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+62 more)

### Community 72 - "sanitize"
Cohesion: 0.07
Nodes (90): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+82 more)

### Community 73 - "observe-reservations.ts"
Cohesion: 0.07
Nodes (77): material(), reservationOutbox(), inheritedOverrides, inspectionEnv, inspectionOverrides(), failedTargetRun(), failing, passing (+69 more)

### Community 74 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (36): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+28 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (48): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered (+40 more)

### Community 76 - "delivery-task.ts"
Cohesion: 0.10
Nodes (29): scratchInstructions(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, Execute, readSuppliedInstructions(), runsInPrimaryCheckout(), SUPPLIED_INSTRUCTIONS_LIMIT (+21 more)

### Community 77 - "original-git.ts"
Cohesion: 0.16
Nodes (32): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), hasCommit(), isSha() (+24 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (55): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), failedLookup(), stopInstruction(), Stopped, stoppedDeliveryTitle() (+47 more)

### Community 79 - "GitHubOperations"
Cohesion: 0.31
Nodes (5): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 80 - "unsent-time.ts"
Cohesion: 0.14
Nodes (24): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Board, boardHours(), coverageSeconds() (+16 more)

### Community 81 - "repair.ts"
Cohesion: 0.14
Nodes (30): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, interval() (+22 more)

### Community 82 - "eligibility.ts"
Cohesion: 0.17
Nodes (17): isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), read(), casePacket(), refusal (+9 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 84 - "Ticket"
Cohesion: 0.08
Nodes (38): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+30 more)

### Community 85 - "Execute"
Cohesion: 0.08
Nodes (57): Execute, coveredIssueReadback(), closure(), comment(), closesIssue(), linkedBody(), linkPR(), DependabotPR (+49 more)

### Community 86 - "features.ts"
Cohesion: 0.08
Nodes (47): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), Link (+39 more)

### Community 87 - "Engine"
Cohesion: 0.07
Nodes (27): ResumeProject, az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE (+19 more)

### Community 88 - "accessibility-sources.ts"
Cohesion: 0.11
Nodes (39): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable() (+31 more)

### Community 89 - "change-scope.ts"
Cohesion: 0.10
Nodes (33): ApproachSchema, heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+25 more)

### Community 90 - "Conversation.tsx"
Cohesion: 0.17
Nodes (16): ChatMarkdown(), Conversation(), ConversationDraft, handoffStatusLabel, ChatMarkdown, MessageText(), receiptLabel(), slackMessageStatus() (+8 more)

### Community 91 - ".getEffect"
Cohesion: 0.09
Nodes (46): hasLaneEffect(), readBackLegacyLane(), Route, CurrentOwner, HarnessEffect, NEEDS_EFFECT_ID, runGuard(), rejectStalePromotions() (+38 more)

### Community 92 - "CommandFailure"
Cohesion: 0.08
Nodes (47): HarnessControl, withHarnessWork(), ancestry, deferred, nodeCases(), observedCases(), pass, plan (+39 more)

### Community 93 - "read-only-stop.ts"
Cohesion: 0.06
Nodes (56): nextAttemptAt(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted, isSetupStop(), SETUP_STOP_CAP (+48 more)

### Community 94 - "proof-comment.ts"
Cohesion: 0.23
Nodes (18): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+10 more)

### Community 95 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (31): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+23 more)

### Community 96 - "features/commands.ts"
Cohesion: 0.21
Nodes (29): commandFeature(), reviewQuestions(), automaticIntakeWait(), draftAccessWait(), draftCaptureRetryOption(), draftScopeWait(), failedDraftCapture(), isCaptureRound() (+21 more)

### Community 97 - "local-config.ts"
Cohesion: 0.08
Nodes (48): AlertContext, assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope() (+40 more)

### Community 98 - "service-health.ts"
Cohesion: 0.05
Nodes (53): replacedReadback(), providerFailure(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), args, expired, historical (+45 more)

### Community 99 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (35): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+27 more)

### Community 100 - "brain/brain-maintenance.ts"
Cohesion: 0.09
Nodes (27): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+19 more)

### Community 101 - "conversations/slack.ts"
Cohesion: 0.09
Nodes (24): MergeNotifications, comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema, SlackResultSchema (+16 more)

### Community 102 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.08
Nodes (25): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+17 more)

### Community 104 - "backlog-promotion.ts"
Cohesion: 0.05
Nodes (104): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold, CheckoutSource, currentCheckoutOwner() (+96 more)

### Community 105 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (48): runningRevision(), runningRevision(), ROOT, Body, DeploymentFenceState, fenceTokenDigest(), releaseIdentity(), runtimeRevision() (+40 more)

### Community 106 - "MaintenanceRun"
Cohesion: 0.08
Nodes (43): vendorRetrospective(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup() (+35 more)

### Community 107 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (50): withWriteCredential(), dailyCheckpointRoute(), file, project, root, projectById(), checkFailedNative(), completedClaim() (+42 more)

### Community 108 - ".emit"
Cohesion: 0.07
Nodes (49): configureChannelNotices(), configureNotices(), retryRecipientLookup(), reconcileConversation(), recoverCTOInput(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement() (+41 more)

### Community 109 - "return-to-pickup.ts"
Cohesion: 0.19
Nodes (18): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+10 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (22): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn() (+14 more)

### Community 112 - "indeterminate"
Cohesion: 0.09
Nodes (48): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+40 more)

### Community 113 - "Outbox.tsx"
Cohesion: 0.05
Nodes (58): knowledgeOutbox(), checkpointWorkHistory(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST, LessonDecision (+50 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.08
Nodes (57): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+49 more)

### Community 115 - "canonical"
Cohesion: 0.09
Nodes (29): matchesScannerObservation(), CaptureRecipient, captureRecipient(), maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+21 more)

### Community 116 - "http/context.ts"
Cohesion: 0.17
Nodes (9): PORT, RequestContext, ServiceContext, OfficeConfigInputs, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay() (+1 more)

### Community 117 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 118 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 119 - "retire-backlogged.ts"
Cohesion: 0.29
Nodes (10): initialBacklog(), initialManualStart(), needsReconciliation(), pickupLane(), placedSince(), retireBacklogged(), STOPPED, draftPushEffectId() (+2 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "enrollment-gate.ts"
Cohesion: 0.33
Nodes (15): currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+7 more)

### Community 122 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 123 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 124 - "transport.ts"
Cohesion: 0.08
Nodes (41): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+33 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "run-accounting.ts"
Cohesion: 0.04
Nodes (80): helperTelemetry(), dispatchExposure(), BoundedRead, done(), readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence() (+72 more)

### Community 127 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (54): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+46 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "github.ts"
Cohesion: 0.08
Nodes (33): withGitHubOperation(), checkProvenance(), carry(), GitHubMonitor, Field, issueBoardValue(), Option, Project (+25 more)

### Community 131 - "app-config.ts"
Cohesion: 0.27
Nodes (16): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+8 more)

### Community 132 - "ITDeskBlockers.tsx"
Cohesion: 0.15
Nodes (21): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason() (+13 more)

### Community 133 - "follow-up-tools.ts"
Cohesion: 0.09
Nodes (35): cardSchema, commentSchema, followUpReceipt(), FollowUpReceipt, followUpWrite(), FollowUpWrite, id, providerId (+27 more)

### Community 134 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 135 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (34): AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+26 more)

### Community 136 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 138 - "history-archive.ts"
Cohesion: 0.40
Nodes (7): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS

### Community 139 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 140 - "currentAssignment"
Cohesion: 0.06
Nodes (89): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasOrdinaryLaneWrite(), busy(), placedAfterStop(), requeueReturned(), restoreBlockedDecision() (+81 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 142 - "saved-completion.ts"
Cohesion: 0.39
Nodes (7): savedStageCompletion(), assertCodexFormats(), assertStrictOutputSchema(), assertWorkerSchema(), completedOutput(), completedOutputWithProof(), TIMED_OUT_WRITER

### Community 143 - "hours-history.ts"
Cohesion: 0.09
Nodes (39): OPERATOR_LOGIN, Finding, Attempt, spentHours(), Project, Registry, ticketNumber(), correctedPublication() (+31 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.12
Nodes (35): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+27 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "work.ts"
Cohesion: 0.07
Nodes (39): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+31 more)

### Community 147 - "pr-metadata.ts"
Cohesion: 0.14
Nodes (26): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail() (+18 more)

### Community 148 - "QuestionStepper.tsx"
Cohesion: 0.12
Nodes (28): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, FeatureRoundAuthor, OutboxQuestionRound(), send() (+20 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 151 - "activeEffectId"
Cohesion: 0.06
Nodes (101): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+93 more)

### Community 152 - "pre-tool-vendor-proof.ts"
Cohesion: 0.13
Nodes (33): worker(), originalFollowUp(), check(), requireEvidence(), inspectHistoricalCommands(), bindOriginalComments(), comment, providerId (+25 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 154 - "covered-alert/observe.ts"
Cohesion: 0.19
Nodes (23): [id, job, ...extra], project, coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeOriginal(), assertOriginalClaims() (+15 more)

### Community 155 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 156 - "poll-timings.ts"
Cohesion: 0.13
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.09
Nodes (30): ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline(), exitFailure() (+22 more)

### Community 163 - "ref_node_child_process"
Cohesion: 0.13
Nodes (14): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), full(), pathsFromDiff(), selectPaths() (+6 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 165 - "GitHubDelivery"
Cohesion: 0.05
Nodes (56): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), CheckoutMismatch (+48 more)

### Community 166 - "scoped-reads.ts"
Cohesion: 0.14
Nodes (22): SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts, scopedReads() (+14 more)

### Community 167 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 168 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "release-marker-stop.ts"
Cohesion: 0.13
Nodes (28): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), recordReturn() (+20 more)

### Community 173 - "remove-candidate.ts"
Cohesion: 0.22
Nodes (19): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+11 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.13
Nodes (25): sourceGap, priorComparisons(), savedSourceEvidence(), readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider (+17 more)

### Community 175 - "write-boundary.ts"
Cohesion: 0.08
Nodes (53): ActiveEntry, GitHubAppConfig, RouteEntry, prEditProofRefusal(), discoveredAuthor(), expectedAuthor(), appHistory(), bindingMatches() (+45 more)

### Community 176 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 177 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 178 - "trial-pr-edit.ts"
Cohesion: 0.07
Nodes (73): ProofComment, QualifyEntry, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket (+65 more)

### Community 180 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 181 - "github-delivery.ts"
Cohesion: 0.03
Nodes (231): BasePreflightBoardRetry, currentBoundWorker(), recoverCompletedQuota(), removeAdoptedClone(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+223 more)

### Community 182 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 183 - "history-budget.ts"
Cohesion: 0.21
Nodes (8): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, ClassifyInput, moveBranch(), Execute

### Community 184 - "work-results.ts"
Cohesion: 0.09
Nodes (44): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+36 more)

### Community 185 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 186 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 187 - "offices.ts"
Cohesion: 0.05
Nodes (93): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), assignmentKnowledge(), knowledgeChatPrompt(), chatRecords() (+85 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "track-alerts.ts"
Cohesion: 0.09
Nodes (34): observeCoveredAlert(), fixedPrewriter(), defaultPickupStatus(), closeAlertIssue(), alertScanHealth(), Attempt, beginAlertScan(), History (+26 more)

### Community 193 - "retry-publication.ts"
Cohesion: 0.18
Nodes (10): Attempt, commit, date, files, id, pull, ref, refresh (+2 more)

### Community 200 - "observe-prs.ts"
Cohesion: 0.07
Nodes (57): resumeProviderReviews(), observeFailedMergeChecks(), observe(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive() (+49 more)

### Community 202 - "delivery-scratch.ts"
Cohesion: 0.25
Nodes (14): cleanOne(), cleanupDeliveryScratch(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry (+6 more)

### Community 203 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (33): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), bindFailedCheck(), positive(), qualityRunId() (+25 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 207 - "HistoryRefusal"
Cohesion: 0.10
Nodes (43): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+35 more)

### Community 208 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 209 - "metadata-park-words.ts"
Cohesion: 0.44
Nodes (8): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence()

### Community 210 - "holdReason"
Cohesion: 0.06
Nodes (59): publishedClosingIssues(), METADATA_PARKS_PER_OBSERVATION, creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), approveMerge(), AdoptionBinding, guardBoardMerge() (+51 more)

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 219 - "process.ts"
Cohesion: 0.06
Nodes (54): boundGitHubRunner(), credentialOptions(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison() (+46 more)

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 228 - "checkout-status.ts"
Cohesion: 0.14
Nodes (14): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+6 more)

### Community 238 - "projects.ts"
Cohesion: 0.11
Nodes (22): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, LEGACY_JIRA_CONNECTION, officeConfigRoute(), officeConfigSummary() (+14 more)

### Community 241 - "create-candidate.ts"
Cohesion: 0.22
Nodes (14): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies(), major() (+6 more)

### Community 243 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `retired-checkout.ts`, `TicketJob`, `unsettledEffects`, `agents.ts`, `action-facts.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `automation-merge.ts`, `writer-handoff.ts`, `index.ts`, `metadata-recheck-cards.ts`, `restart-writer.ts`, `blocker-followups.ts`, `reconcileGitHubWrite`, `OfficeProject`, `outbox.ts`, `incidents/routes.ts`, `ref_node_fs`, `deploy.ts`, `knowledge.ts`, `.save`, `worker-runtime.ts`, `github/issue-publication.ts`, `ref_node_crypto`, `assignment-poll.ts`, `.activeClaims`, `supplemental-assignment.ts`, `ref_node_sqlite`, `lesson-selection.ts`, `notifications.ts`, `jira-azure/issue-publication.ts`, `intent.ts`, `brain/reader.ts`, `scheduled-captures.ts`, `Offices`, `identity-runtime.ts`, `admit-improvement.ts`, `shared.ts`, `stopped-record.ts`, `goal-evidence.ts`, `daily-cto.ts`, `maintenance/maintenance.ts`, `ref_zod`, `investigations/ledger.ts`, `bot-redo/reconcile.ts`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `config.ts`, `time-scope.ts`, `coordination.ts`, `scheduler.ts`, `delivery-retry.ts`, `sanitize`, `observe-reservations.ts`, `judge-resumes.ts`, `delivery-task.ts`, `original-git.ts`, `scheduled-work.ts`, `GitHubOperations`, `unsent-time.ts`, `eligibility.ts`, `promotion-pr.ts`, `Ticket`, `Execute`, `features.ts`, `Engine`, `accessibility-sources.ts`, `.getEffect`, `CommandFailure`, `read-only-stop.ts`, `proof-comment.ts`, `ticket-evidence.ts`, `features/commands.ts`, `service-health.ts`, `cms-handoff/ledger.ts`, `brain/brain-maintenance.ts`, `conversations/slack.ts`, `state-parts.ts`, `backlog-promotion.ts`, `MaintenanceRun`, `failed-native-archive.ts`, `.emit`, `return-to-pickup.ts`, `sign-in-unpark.ts`, `indeterminate`, `retire-backlogged.ts`, `enrollment-gate.ts`, `source-comparison-packet.ts`, `transport.ts`, `observe-github-merges.ts`, `run-accounting.ts`, `conversations/conversations.ts`, `github.ts`, `ITDeskBlockers.tsx`, `owner-merged-stopped.ts`, `currentAssignment`, `session-bridge.ts`, `saved-completion.ts`, `hours-history.ts`, `cost-ledger.ts`, `pr-metadata.ts`, `activeEffectId`, `pre-tool-vendor-proof.ts`, `covered-alert/observe.ts`, `poll-timings.ts`, `pr-observation-graphql.ts`, `GitHubDelivery`, `scoped-reads.ts`, `release-marker-stop.ts`, `remove-candidate.ts`, `source-review-boundary.ts`, `write-boundary.ts`, `it-request.ts`, `trial-pr-edit.ts`, `FeatureWorkflow`, `github-delivery.ts`, `history-budget.ts`, `offices.ts`, `track-alerts.ts`, `delivery-scratch.ts`, `HistoryRefusal`, `resume-control.ts`, `holdReason`, `process.ts`, `create-candidate.ts`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.044144392394599066 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `TicketJob` to `unsettledEffects`, `follow-up-tools.ts`, `automation-merge.ts`, `writer-handoff.ts`, `currentAssignment`, `metadata-recheck-cards.ts`, `restart-writer.ts`, `pr-metadata.ts`, `outbox.ts`, `activeEffectId`, `pre-tool-vendor-proof.ts`, `covered-alert/observe.ts`, `knowledge.ts`, `worker-runtime.ts`, `workflow-audit/audit.ts`, `.activeClaims`, `supplemental-assignment.ts`, `GitHubDelivery`, `ref_node_sqlite`, `intent.ts`, `shared.ts`, `trial-pr-edit.ts`, `wiki-check.ts`, `github-delivery.ts`, `Store`, `offices.ts`, `investigations/ledger.ts`, `release-marker-policy.ts`, `source-review-evidence.ts`, `owner-completion/decision.ts`, `coordination.ts`, `observe-prs.ts`, `sanitize`, `delivery-task.ts`, `scheduled-work.ts`, `eligibility.ts`, `holdReason`, `Execute`, `accessibility-sources.ts`, `cms-handoff/ledger.ts`, `brain/brain-maintenance.ts`, `MaintenanceRun`, `failed-native-archive.ts`, `.emit`, `return-to-pickup.ts`, `indeterminate`, `create-candidate.ts`, `canonical`, `run-accounting.ts`, `conversations/conversations.ts`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `ref_react` be split into smaller, more focused modules?**
  _Cohesion score 0.05660377358490566 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `retired-checkout.ts`, `officeTime`, `unsettledEffects`, `run-retrospective.ts`, `owner-merged-stopped.ts`, `automation-merge.ts`, `writer-handoff.ts`, `resume-arrivals.ts`, `currentAssignment`, `metered-runner.ts`, `metadata-recheck-cards.ts`, `restart-writer.ts`, `reconcileGitHubWrite`, `outbox.ts`, `activeEffectId`, `covered-alert/observe.ts`, `ref_node_crypto`, `assignment-poll.ts`, `.activeClaims`, `supplemental-assignment.ts`, `GitHubDelivery`, `scan.ts`, `release-marker-stop.ts`, `remove-candidate.ts`, `shared.ts`, `github-delivery.ts`, `stopped-record.ts`, `daily-cto.ts`, `Store`, `bot-redo/reconcile.ts`, `track-alerts.ts`, `ticket-stage-runner.ts`, `owner-completion/decision.ts`, `coordination.ts`, `scheduler.ts`, `delivery-retry.ts`, `observe-prs.ts`, `observe-reservations.ts`, `delivery-scratch.ts`, `readiness/failed-check-diagnosis.ts`, `delivery-task.ts`, `original-git.ts`, `scheduled-work.ts`, `HistoryRefusal`, `sanitize`, `holdReason`, `eligibility.ts`, `Execute`, `.getEffect`, `CommandFailure`, `proof-comment.ts`, `service-health.ts`, `conversations/slack.ts`, `backlog-promotion.ts`, `MaintenanceRun`, `return-to-pickup.ts`, `sign-in-unpark.ts`, `create-candidate.ts`, `Outbox.tsx`, `retire-backlogged.ts`, `enrollment-gate.ts`, `transport.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05096213531967722 - nodes in this community are weakly interconnected._
- **Should `unsettledEffects` be split into smaller, more focused modules?**
  _Cohesion score 0.03649237472766884 - nodes in this community are weakly interconnected._