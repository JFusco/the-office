# Graph Report - the-office  (2026-12-29)

## Corpus Check
- 2038 files · ~933,118 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11267 nodes · 53706 edges · 222 communities (214 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1549 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `290b4c38`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- display-check.ts
- sanitize
- MapView.tsx
- officeTime
- refusal-binding.ts
- digest
- retired-completion.ts
- run-retrospective.ts
- resume-arrivals.ts
- agents.ts
- accept-stage-result.ts
- GitHubDelivery
- call-scope.ts
- offices.ts
- metadata-recheck-cards.ts
- matchingOwner
- stale-base-update.ts
- delivery.ts
- OfficeProject
- credential-spans.ts
- App.tsx
- outbox.ts
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- run.ts
- deployed-fixes.ts
- .save
- review-dependencies.ts
- worker-runtime.ts
- EffectIntent
- shared.ts
- ref_node_crypto
- local-config.ts
- WorkTime
- tracking-issue.ts
- ref_node_sqlite
- routing.ts
- jira-azure/issue-publication.ts
- link-draft-issue.ts
- checkedProjectKey
- covered-alert/observe.ts
- trial-pr-edit.ts
- incidents.ts
- scheduled-captures.ts
- Offices
- write-boundary.ts
- cx
- admit-improvement.ts
- jira-to-do.ts
- authorize.ts
- credential-spans.ts
- stopped-record.ts
- dependabot-tracker-progress.ts
- Coordinator
- ref_node_path
- maintenance/maintenance.ts
- knowledge.ts
- cms-handoff/capture.ts
- blocker-followups.ts
- pre-push-boundary.ts
- quota-governor.ts
- accessibility-sources.ts
- Ticket
- jira-time.ts
- github-workflows.ts
- plan-handoff.ts
- coordination.ts
- pr-observation-graphql.ts
- Store
- delivery-retry.ts
- authorization.ts
- dependency-bots/major-reservation.ts
- investigations/ledger.ts
- judge-resumes.ts
- JiraIssuePublisher
- original-git.ts
- scheduled-work.ts
- process.ts
- rate-limit-samples.ts
- repair.ts
- bot-redo/request.ts
- promotion-pr.ts
- features/commands.ts
- Inspector.tsx
- features/commands.ts
- bot-redo/ledger.ts
- enrollment-gate.ts
- on-merge-sync.cjs
- hours-history.ts
- project-graphql.ts
- pnpm-age-violation.ts
- source-scan-archive.ts
- accounted-write.ts
- paired-tests.ts
- controller-runtime.ts
- retire-backlogged.ts
- common.cjs
- failed-invocation.ts
- original-evidence.ts
- TelemetryPanel.tsx
- useOfficePreferences.ts
- state-parts.ts
- linked-pickup.ts
- ref_node_fs
- interrupted-work-recovery.ts
- failed-native-archive.ts
- publish-pr.ts
- readiness/failed-check-diagnosis.ts
- snapshot-stores.ts
- writer-admission.ts
- classify-marked-commits.ts
- github-delivery.ts
- deploy-command.ts
- publish-refresh.cjs
- service-health.ts
- intent.ts
- time-ledger.ts
- it-specialist.ts
- merge-wiki-sync.cjs
- daily-cto.ts
- .transition
- bare-value.ts
- assign-unowned-issue.ts
- observe-github-merges.ts
- run-accounting.ts
- features/workflow.ts
- recovery-read-scope.ts
- audit-plan-candidates.cjs
- sign-in-unpark.ts
- scheduler.ts
- assignment-poll-interval.ts
- work.ts
- readBoundedBytesNoFollowSync
- run-inventory-agreement.ts
- retry-publication.ts
- session-context-client.ts
- useLiveTiming.ts
- compare-handoffs.ts
- pr-conversation-comment.ts
- session-bridge.ts
- call-ledger.ts
- time-scope.ts
- cost-ledger.ts
- archive-plan.cjs
- timed-statements.ts
- observe-metadata-patch.ts
- features.ts
- session-context-file.ts
- intake-owner.ts
- ref_node_util
- MaintenanceRun
- harness-baseline.ts
- OfficeConfigView.tsx
- RecoveryReadEvidence
- recorded-gh-command.ts
- pr-observation-shape.ts
- routing.cjs
- workflow-audit/audit.ts
- wiki-graph.cjs
- plans.cjs
- continue-access-only-plan.ts
- validate_wiki_pr_body.cjs
- session-context-file.ts
- refresh-issue-state.cjs
- currentAssignment
- incident-command.ts
- ref_zod
- recorded-gh-command.ts
- spawn-command.ts
- session-scope.ts
- TicketJob
- remove-candidate.ts
- scan.ts
- route-activation.ts
- TeamMessage
- vendor-readback-action.ts
- resolve-recipient.ts
- continue-ownership-read.ts
- track-alerts.ts
- local-history.ts
- restart-writer.ts
- history-budget.ts
- delivery-scratch.ts
- scheduled
- owned-artifact.ts
- CommandFailure
- reconcile-merges.cjs
- schema-refusal.ts
- release-marker-policy.ts
- observed.ts
- windowFor
- plan-competition.ts
- create-candidate.ts
- assignment-poll.ts
- evidence-text.ts
- command-registry.ts
- detail-html.cjs
- packed-consumer-pnpm.ts
- .emit
- telemetry/report.ts
- retrospective-facts.ts
- retired-links.cjs
- HistoryRefusal
- resume-control.ts
- .getEffect
- validate_pr_body.cjs
- extract-worker.mjs
- publisher-wait.ts
- extract-worker.mjs
- ref_node_child_process
- notifications.ts
- session-snapshot-cleanup.ts
- SessionBridge
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 798 edges
2. `TicketJob` - 486 edges
3. `digest()` - 436 edges
4. `GitHubDelivery` - 266 edges
5. `command()` - 219 edges
6. `holdReason()` - 211 edges
7. `currentAssignment()` - 202 edges
8. `workKey()` - 175 edges
9. `StageResult` - 162 edges
10. `OfficeSnapshot` - 161 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `chatRecords()` --indirect_call--> `lessonKey()`  [INFERRED]
  server/knowledge/chat-records.ts → src/knowledge/lesson-groups.ts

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
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/scheduling/requests.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (222 total, 8 thin omitted)

### Community 0 - "display-check.ts"
Cohesion: 0.06
Nodes (42): ActionFact, ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+34 more)

### Community 1 - "sanitize"
Cohesion: 0.05
Nodes (66): assertConversationReadback(), ConversationResultSchema, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+58 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.03
Nodes (103): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+95 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (146): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), clockOptions, day, Instant, milliseconds, minutes (+138 more)

### Community 4 - "refusal-binding.ts"
Cohesion: 0.13
Nodes (21): requeueSpentPreflight(), originalWriterPull(), pendingCoveredBinding(), protectedAlertOriginal(), recognized, assertRefusalBinding(), candidateMatches(), Refusal (+13 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (138): runHarnessStage(), metadataParkRecheck(), Park, parkLease(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt(), reviewedDescription() (+130 more)

### Community 6 - "retired-completion.ts"
Cohesion: 0.13
Nodes (21): BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion, digest (+13 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (115): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), Origin, prepareSuggestion(), previewResult, PrivatePreview (+107 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (99): writerOutbox(), packageAgeDetail(), withoutPackageAgeDetail(), WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+91 more)

### Community 9 - "agents.ts"
Cohesion: 0.03
Nodes (87): followupReadOnly(), slackVerifyPrompt(), SlackResultSchema, SlackVerificationSchema, HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, declaredReviewInputSchema (+79 more)

### Community 10 - "accept-stage-result.ts"
Cohesion: 0.03
Nodes (172): currentBoundWorker(), readBoundRecovery(), reviewedImplementer(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+164 more)

### Community 11 - "GitHubDelivery"
Cohesion: 0.06
Nodes (48): expiredRefusal(), outputs, quotaObserver(), originalQuotaReceipts(), readWriterReceipts(), requireAssignedCandidate(), requireEmptyWriter(), writer() (+40 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.14
Nodes (26): failed(), graphqlCounts(), bindGitHubRunner(), boundGitHubRunner(), currentGitHubOperation(), currentGitHubProject(), currentGitHubSource(), githubCli() (+18 more)

### Community 13 - "offices.ts"
Cohesion: 0.03
Nodes (114): [cmd,...rawArgs], runningRevision(), runningRevision(), DISPLAY_INPUT, displayEnabled(), Loaded, parseUniqueJson(), readDisplay() (+106 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (76): effectIdGuard(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, activeMetadataPark(), finishMetadataPark() (+68 more)

### Community 15 - "matchingOwner"
Cohesion: 0.09
Nodes (36): AdmissionOwners, admittedOwners(), matchingOwner(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup(), decisionMarker(), recordMetadataParkIssueStop() (+28 more)

### Community 16 - "stale-base-update.ts"
Cohesion: 0.05
Nodes (115): assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), inspectionOverrides(), namedRepairIds(), DeliveryAuthorityInput, verifyOwnedIssueStatus(), METADATA_FINDING, blockEffects() (+107 more)

### Community 17 - "delivery.ts"
Cohesion: 0.10
Nodes (33): Checks, ChecksForHead, labels, Observation, terminal, check, Coverage, digest (+25 more)

### Community 18 - "OfficeProject"
Cohesion: 0.09
Nodes (38): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+30 more)

### Community 19 - "credential-spans.ts"
Cohesion: 0.05
Nodes (49): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+41 more)

### Community 20 - "App.tsx"
Cohesion: 0.04
Nodes (65): outboxSummary(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf() (+57 more)

### Community 21 - "outbox.ts"
Cohesion: 0.04
Nodes (74): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+66 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (61): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+53 more)

### Community 23 - "index.tsx"
Cohesion: 0.05
Nodes (91): TeamView, lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply() (+83 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.07
Nodes (69): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+61 more)

### Community 25 - "deploy.ts"
Cohesion: 0.07
Nodes (58): ControllerEffects, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, DeployFacts, append() (+50 more)

### Community 26 - "run.ts"
Cohesion: 0.14
Nodes (24): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, OFFICE_FIX_PROMPT, OfficeFixResult (+16 more)

### Community 27 - "deployed-fixes.ts"
Cohesion: 0.08
Nodes (57): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+49 more)

### Community 28 - ".save"
Cohesion: 0.10
Nodes (41): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+33 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.08
Nodes (56): INVENTORY_FILE, deployLockPath(), writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document (+48 more)

### Community 30 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (55): candidateWorkspaceEnvironment(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), LessonSelection, clearUnblockBrief(), key() (+47 more)

### Community 31 - "EffectIntent"
Cohesion: 0.07
Nodes (44): Write, FeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody() (+36 more)

### Community 32 - "shared.ts"
Cohesion: 0.05
Nodes (72): followUpPicture(), publishITReport(), DailyCTOSummary, GoalProgress, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId (+64 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.10
Nodes (66): live(), retirementReasons(), canonical(), displayBySubject(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+58 more)

### Community 34 - "local-config.ts"
Cohesion: 0.08
Nodes (50): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope() (+42 more)

### Community 35 - "WorkTime"
Cohesion: 0.11
Nodes (22): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+14 more)

### Community 36 - "tracking-issue.ts"
Cohesion: 0.05
Nodes (87): coveredIssueReadback(), closure(), comment(), readBackOrThrow(), retryRead(), AlertIssue, alertIssueBody(), alertIssueTitle() (+79 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (67): assessmentSubject(), originalWriter(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity() (+59 more)

### Community 38 - "routing.ts"
Cohesion: 0.08
Nodes (34): validModelSetting(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription() (+26 more)

### Community 39 - "jira-azure/issue-publication.ts"
Cohesion: 0.05
Nodes (72): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+64 more)

### Community 40 - "link-draft-issue.ts"
Cohesion: 0.20
Nodes (17): publishedClosingIssues(), assertExistingPublication(), ExistingPublicationConflict, assertDraftClaimHistory(), DRAFT_COMMENT_REFUSAL, draftCommentOmitted(), linkDraftIssue(), omissionBinding() (+9 more)

### Community 41 - "checkedProjectKey"
Cohesion: 0.07
Nodes (71): assessLessonGap(), assessment, sentence, checkExistingWork(), coverageHead(), read(), verifyCitation(), approvedGap() (+63 more)

### Community 42 - "covered-alert/observe.ts"
Cohesion: 0.11
Nodes (35): [id, job, ...extra], project, OwnerCloseoutBoard, assessOriginal(), privatePath(), coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent() (+27 more)

### Community 43 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (102): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+94 more)

### Community 44 - "incidents.ts"
Cohesion: 0.08
Nodes (51): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), incidentId(), mailboxFreeze() (+43 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (52): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), captureRequests(), assessmentEnabled() (+44 more)

### Community 46 - "Offices"
Cohesion: 0.10
Nodes (10): QuestionNotifications, connectInitiative(), CONSOLIDATED, CONSOLIDATED_AT, seedProjectLessons(), SEEDS, seedOfficeLessons(), SEEDS (+2 more)

### Community 47 - "write-boundary.ts"
Cohesion: 0.06
Nodes (47): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+39 more)

### Community 48 - "cx"
Cohesion: 0.08
Nodes (63): itAgent(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+55 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (74): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+66 more)

### Community 50 - "jira-to-do.ts"
Cohesion: 0.12
Nodes (29): deliveryIntakeBlocker(), appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues(), publicationClosingQuery (+21 more)

### Community 51 - "authorize.ts"
Cohesion: 0.12
Nodes (29): assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document(), featureRoot(), FeatureCommandSchema (+21 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (61): decidedFor(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+53 more)

### Community 54 - "dependabot-tracker-progress.ts"
Cohesion: 0.15
Nodes (20): DEPENDABOT, dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), compareCommits(), dependabotTrackerProgress(), oid() (+12 more)

### Community 55 - "Coordinator"
Cohesion: 0.07
Nodes (4): savePickup(), coordination(), Coordinator, PollTrace

### Community 56 - "ref_node_path"
Cohesion: 0.03
Nodes (269): recoverCTOInput(), StoppedWriter, actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, readOriginalWriter() (+261 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.04
Nodes (61): maintenancePolicies(), captureLearning(), captureMaintenanceStep(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+53 more)

### Community 58 - "knowledge.ts"
Cohesion: 0.06
Nodes (56): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+48 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (57): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+49 more)

### Community 60 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (58): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+50 more)

### Community 61 - "pre-push-boundary.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 62 - "quota-governor.ts"
Cohesion: 0.14
Nodes (20): boardReadFailure(), githubAuthError(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), GraphqlAnswer, graphqlAnswer() (+12 more)

### Community 63 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (103): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assignedAsExpected() (+95 more)

### Community 64 - "Ticket"
Cohesion: 0.03
Nodes (173): jiraChatPrompt(), nextAttemptAt(), afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute() (+165 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.07
Nodes (53): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+45 more)

### Community 66 - "github-workflows.ts"
Cohesion: 0.16
Nodes (20): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+12 more)

### Community 67 - "plan-handoff.ts"
Cohesion: 0.14
Nodes (31): acceptPlanRequest(), assertPlanIssue(), assertPlanOwner(), issueInputs(), planBinding(), planningRequest(), planWorker(), proposedPlan() (+23 more)

### Community 68 - "coordination.ts"
Cohesion: 0.10
Nodes (42): reconcileNoticeConfirmations(), Admission, admit(), admissionBlocker(), intakeControls(), admitQueuedReview(), reviewAdmission(), compatible() (+34 more)

### Community 69 - "pr-observation-graphql.ts"
Cohesion: 0.11
Nodes (31): ChildRequest, headCheckRuns(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), isOid() (+23 more)

### Community 70 - "Store"
Cohesion: 0.05
Nodes (49): ConversationRetry, reconcileConversation(), accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), CorrectionStep (+41 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (77): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+69 more)

### Community 72 - "authorization.ts"
Cohesion: 0.07
Nodes (85): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+77 more)

### Community 73 - "dependency-bots/major-reservation.ts"
Cohesion: 0.17
Nodes (29): material(), reservationOutbox(), pinCourierTracker(), competingAssignment, dependentPullDetail, dependentWorkDetail, hasActiveReservationAssignment(), hasExternalDeliveryReadback() (+21 more)

### Community 74 - "investigations/ledger.ts"
Cohesion: 0.09
Nodes (41): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+33 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (51): absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, boundaryCrossed(), Crossing, Progress (+43 more)

### Community 76 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 77 - "original-git.ts"
Cohesion: 0.18
Nodes (25): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), fetchMissingTips(), Git (+17 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (56): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), stoppedDeliveryTitle(), vendorReadbackConversationHistory() (+48 more)

### Community 79 - "process.ts"
Cohesion: 0.04
Nodes (51): DirectoryConnection, GitHubMonitor, GitHubOperations, ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES (+43 more)

### Community 80 - "rate-limit-samples.ts"
Cohesion: 0.12
Nodes (15): GitHubCalls, AppPrincipals, WriteCredential, credentialOptions(), currentWriteCredential(), scope, withWriteCredential(), iso() (+7 more)

### Community 81 - "repair.ts"
Cohesion: 0.17
Nodes (26): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, distinct() (+18 more)

### Community 82 - "bot-redo/request.ts"
Cohesion: 0.16
Nodes (30): rebaseArgs(), RedoPayload, retirePreparation(), checkboxArgs(), checkedBox(), readBackRedo(), awaitOutcome(), BOT_LOGIN (+22 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 84 - "features/commands.ts"
Cohesion: 0.17
Nodes (16): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertEnrollable(), Link, linkFeature() (+8 more)

### Community 85 - "Inspector.tsx"
Cohesion: 0.20
Nodes (20): createConversationDrafts(), DrawerHeading(), DrawerPage(), breadcrumb(), DrawerEntry, drawerPageState(), DrawerPath, popPage() (+12 more)

### Community 86 - "features/commands.ts"
Cohesion: 0.16
Nodes (35): CaptureRequest, captureRequest(), failCapture(), requestCapture(), saveCaptureRequest(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+27 more)

### Community 87 - "bot-redo/ledger.ts"
Cohesion: 0.26
Nodes (14): NOT_LANDED_SETTLE_MS, belongsTo(), botOf(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor() (+6 more)

### Community 88 - "enrollment-gate.ts"
Cohesion: 0.32
Nodes (15): bindFeature(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding() (+7 more)

### Community 89 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 90 - "hours-history.ts"
Cohesion: 0.09
Nodes (35): Attempt, correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers() (+27 more)

### Community 91 - "project-graphql.ts"
Cohesion: 0.06
Nodes (97): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+89 more)

### Community 92 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 93 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+11 more)

### Community 94 - "accounted-write.ts"
Cohesion: 0.25
Nodes (14): recordCandidateCleanup(), maintenanceCandidate(), CandidateRemoval, notOwned(), removeCandidate(), cleanupRetiredCheckouts(), cleanupDue(), retryCandidateCleanup() (+6 more)

### Community 95 - "paired-tests.ts"
Cohesion: 0.10
Nodes (39): Candidate, ancestry, deferred, nodeCases(), observedCases(), pass, plan, position (+31 more)

### Community 96 - "controller-runtime.ts"
Cohesion: 0.12
Nodes (18): project, [projectId, jobId, ...extra], file, project, root, projectData(), StoreDatabase, controllerEffects() (+10 more)

### Community 97 - "retire-backlogged.ts"
Cohesion: 0.24
Nodes (12): initialBacklog(), initialManualStart(), needsReconciliation(), pickupLane(), placedSince(), retireBacklogged(), STOPPED, draftPushEffectId() (+4 more)

### Community 98 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 99 - "failed-invocation.ts"
Cohesion: 0.25
Nodes (6): steps, QuotaGovernor, Resource, CapturedFailure, captures, GitHubRefusalEvidence

### Community 100 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 101 - "TelemetryPanel.tsx"
Cohesion: 0.23
Nodes (17): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+9 more)

### Community 102 - "useOfficePreferences.ts"
Cohesion: 0.09
Nodes (20): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+12 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.19
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 104 - "linked-pickup.ts"
Cohesion: 0.10
Nodes (52): refreshBacklogPromotionOutbox(), BacklogPromotionAction, backlogPromotionActionFields(), WriterReads, admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES (+44 more)

### Community 105 - "ref_node_fs"
Cohesion: 0.09
Nodes (46): AppTrialCommandIO, Body, DeploymentFenceState, fenceTokenDigest(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+38 more)

### Community 106 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 107 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (42): accessibilitySources(), dailyCheckpointRoute(), Project, projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope() (+34 more)

### Community 108 - "publish-pr.ts"
Cohesion: 0.06
Nodes (59): harnessStageResult(), receipt(), BoardRecoveryConflict, boardRecoveryDraft(), savedPublication(), pushArguments(), createdContentSha256(), draftProvenanceRead() (+51 more)

### Community 109 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.13
Nodes (29): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), positive(), STATE, UNFINISHED, commitStatusFailed() (+21 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "writer-admission.ts"
Cohesion: 0.15
Nodes (31): ATTEMPT_DELAYS_MS, implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+23 more)

### Community 112 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (34): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+26 more)

### Community 113 - "github-delivery.ts"
Cohesion: 0.03
Nodes (134): BasePreflightBoardRetry, scratchInstructions(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), dependabotReviewGuidance(), assertParkDecision() (+126 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.08
Nodes (51): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+43 more)

### Community 115 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 116 - "service-health.ts"
Cohesion: 0.13
Nodes (21): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+13 more)

### Community 117 - "intent.ts"
Cohesion: 0.11
Nodes (28): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+20 more)

### Community 118 - "time-ledger.ts"
Cohesion: 0.19
Nodes (21): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Board, boardHours(), coverageSeconds(), fullReceipt() (+13 more)

### Community 119 - "it-specialist.ts"
Cohesion: 0.13
Nodes (20): partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery() (+12 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.05
Nodes (57): deliveryMetrics(), median(), retryDelay(), lastFriday(), ROLLUP_HISTORY, rollupDue(), rollupPrompt(), runRollup() (+49 more)

### Community 122 - ".transition"
Cohesion: 0.29
Nodes (9): reactivateLesson(), retireLesson(), expireLessons(), expiring(), graduateLessons(), graduating(), retire(), retainLesson() (+1 more)

### Community 123 - "bare-value.ts"
Cohesion: 0.11
Nodes (33): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+25 more)

### Community 124 - "assign-unowned-issue.ts"
Cohesion: 0.12
Nodes (28): boundDashboard(), dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard(), Assignment (+20 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 126 - "run-accounting.ts"
Cohesion: 0.05
Nodes (69): BoundedRead, attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout, CodexTokens (+61 more)

### Community 127 - "features/workflow.ts"
Cohesion: 0.09
Nodes (46): discoveryPrompt(), planPrompt(), DiscoverySchema, FreshDiscoverySchema, FreshPlanSchema, FreshQuestionSchema, HarnessCommand, identity (+38 more)

### Community 128 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "sign-in-unpark.ts"
Cohesion: 0.17
Nodes (20): MAX_SIGN_IN_UNPARKS, waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage (+12 more)

### Community 131 - "scheduler.ts"
Cohesion: 0.16
Nodes (14): PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 132 - "assignment-poll-interval.ts"
Cohesion: 0.24
Nodes (9): unsettledAlert(), IDLE_POLL_INTERVAL_MS, idleForPolling(), intakeWritePending(), nextPollDelay(), POLL_INTERVAL_MS, PollFacts, Saved (+1 more)

### Community 133 - "work.ts"
Cohesion: 0.07
Nodes (42): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+34 more)

### Community 134 - "readBoundedBytesNoFollowSync"
Cohesion: 0.07
Nodes (45): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+37 more)

### Community 135 - "run-inventory-agreement.ts"
Cohesion: 0.31
Nodes (8): isKnownCheckStatus(), PROVIDER_CLOCK_SKEW_MS, sameProviderInstant(), clocksAgree(), conclusions, hasKnownRunState(), runInventoryAgreement(), RunRead

### Community 136 - "retry-publication.ts"
Cohesion: 0.17
Nodes (11): shaPattern, Attempt, commit, date, files, id, pull, ref (+3 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.09
Nodes (23): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, InventoryScan, ContextThread (+15 more)

### Community 138 - "useLiveTiming.ts"
Cohesion: 0.18
Nodes (17): args, build, buildDisplay, confirmed, AzureBuild, lastWall, sample(), subscribe() (+9 more)

### Community 139 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 140 - "pr-conversation-comment.ts"
Cohesion: 0.31
Nodes (9): REBASE, rebaseComment(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment() (+1 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.11
Nodes (31): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+23 more)

### Community 142 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 143 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (25): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+17 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "timed-statements.ts"
Cohesion: 0.32
Nodes (11): NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed(), timedRun() (+3 more)

### Community 147 - "observe-metadata-patch.ts"
Cohesion: 0.11
Nodes (29): disqualifiedPlacements, initialBacklogStatus(), botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse() (+21 more)

### Community 148 - "features.ts"
Cohesion: 0.10
Nodes (37): normalizeRound(), FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption, FeaturePhase, FeaturePlanningActivation, FeaturePolicyAuthority (+29 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "intake-owner.ts"
Cohesion: 0.38
Nodes (8): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), maintenanceSuperseded()

### Community 151 - "ref_node_util"
Cohesion: 0.11
Nodes (56): hasOrdinaryLaneWrite(), restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation(), blockedBoardEpisodeId(), blockedBoardHistory() (+48 more)

### Community 152 - "MaintenanceRun"
Cohesion: 0.09
Nodes (43): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+35 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 154 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "pr-observation-shape.ts"
Cohesion: 0.17
Nodes (21): withGitHubOperation(), githubPRDescription(), failPRInventory(), PRInventoryError, closingDirectives(), enumValue(), graphqlPR(), mapped() (+13 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (43): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+35 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "continue-access-only-plan.ts"
Cohesion: 0.44
Nodes (7): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), SKILLS

### Community 163 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 164 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 166 - "currentAssignment"
Cohesion: 0.04
Nodes (149): readBoundResult(), inspect(), unsettledFor(), assertOriginal(), recoverCompletedQuota(), removeAdoptedClone(), AttestedCloseoutWait, harnessCloseout() (+141 more)

### Community 167 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 168 - "ref_zod"
Cohesion: 0.07
Nodes (42): assessmentDomain, hash, payload, row, Fetch, NpmPublication, statementSchema, commit (+34 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "spawn-command.ts"
Cohesion: 0.11
Nodes (27): observeBinaryWrite(), childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline(), exitFailure(), inactivityWatch(), At (+19 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 172 - "TicketJob"
Cohesion: 0.05
Nodes (90): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), CheckoutMismatch (+82 more)

### Community 173 - "remove-candidate.ts"
Cohesion: 0.25
Nodes (17): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+9 more)

### Community 174 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 175 - "route-activation.ts"
Cohesion: 0.07
Nodes (63): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+55 more)

### Community 176 - "TeamMessage"
Cohesion: 0.05
Nodes (75): Conversations, finishLegacyItReadback(), pumpIT(), queuedITMessage(), ctoChatPrompt(), itChatPrompt(), decisionHistory(), HISTORY_RULE (+67 more)

### Community 177 - "vendor-readback-action.ts"
Cohesion: 0.14
Nodes (23): vendorRetrospective(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun(), NEXT_RUN_DUE_MS (+15 more)

### Community 178 - "resolve-recipient.ts"
Cohesion: 0.16
Nodes (15): DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search, searchIds() (+7 more)

### Community 179 - "continue-ownership-read.ts"
Cohesion: 0.17
Nodes (18): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+10 more)

### Community 180 - "track-alerts.ts"
Cohesion: 0.14
Nodes (23): AlertContext, observeCoveredAlert(), fixedPrewriter(), alertScanHealth(), Attempt, beginAlertScan(), History, observations (+15 more)

### Community 181 - "local-history.ts"
Cohesion: 0.12
Nodes (21): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+13 more)

### Community 182 - "restart-writer.ts"
Cohesion: 0.10
Nodes (36): quotaEffects(), readQuotaEffects(), quotaOriginal(), sameQuotaOriginal(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker(), unreplayableQuotaWriter() (+28 more)

### Community 183 - "history-budget.ts"
Cohesion: 0.22
Nodes (6): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, Execute

### Community 184 - "delivery-scratch.ts"
Cohesion: 0.25
Nodes (14): cleanOne(), cleanupDeliveryScratch(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry (+6 more)

### Community 185 - "scheduled"
Cohesion: 0.48
Nodes (7): interval(), runEvidence(), earlier(), runKey(), scheduled(), lineage(), root()

### Community 186 - "owned-artifact.ts"
Cohesion: 0.09
Nodes (36): read(), savedStageCompletion(), acceptedCheckpointResult(), sourceGap, BoundedBytes, done(), readBoundedNoFollow(), readBoundedNoFollowSync() (+28 more)

### Community 187 - "CommandFailure"
Cohesion: 0.19
Nodes (16): Execute, installDependencies(), major(), HarnessControl, withHarnessWork(), Check, harnessChecks(), harnessValidate() (+8 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "observed.ts"
Cohesion: 0.07
Nodes (62): assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy(), lessonInProject(), decideOfficeProposal(), hasUnsavedOfficeMirror() (+54 more)

### Community 192 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 193 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 194 - "create-candidate.ts"
Cohesion: 0.23
Nodes (14): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), retiredBranchMerged() (+6 more)

### Community 195 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (45): currentOutbox(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), openDependabotPulls() (+37 more)

### Community 196 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 197 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 198 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 200 - ".emit"
Cohesion: 0.06
Nodes (52): configureChannelNotices(), configureNotices(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMarkerReview(), laneRefusal, retryCaseLaneReadback() (+44 more)

### Community 201 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 203 - "retrospective-facts.ts"
Cohesion: 0.05
Nodes (64): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+56 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 207 - "HistoryRefusal"
Cohesion: 0.14
Nodes (32): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, compareFixedAlert(), compareHistoryTarget(), historyOid() (+24 more)

### Community 208 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 209 - ".getEffect"
Cohesion: 0.08
Nodes (52): hasLaneEffect(), readBackLegacyLane(), Route, deliveryHumanHeld(), activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID (+44 more)

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 218 - "ref_node_child_process"
Cohesion: 0.11
Nodes (17): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), full(), pathsFromDiff(), selectPaths() (+9 more)

### Community 221 - "notifications.ts"
Cohesion: 0.08
Nodes (34): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+26 more)

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `display-check.ts`, `sanitize`, `officeTime`, `refusal-binding.ts`, `digest`, `retired-completion.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `agents.ts`, `accept-stage-result.ts`, `GitHubDelivery`, `offices.ts`, `metadata-recheck-cards.ts`, `matchingOwner`, `stale-base-update.ts`, `OfficeProject`, `incidents/routes.ts`, `ref_node_fs`, `run.ts`, `deployed-fixes.ts`, `.save`, `worker-runtime.ts`, `EffectIntent`, `ref_node_crypto`, `WorkTime`, `tracking-issue.ts`, `ref_node_sqlite`, `routing.ts`, `jira-azure/issue-publication.ts`, `link-draft-issue.ts`, `checkedProjectKey`, `covered-alert/observe.ts`, `trial-pr-edit.ts`, `scheduled-captures.ts`, `Offices`, `write-boundary.ts`, `admit-improvement.ts`, `jira-to-do.ts`, `authorize.ts`, `stopped-record.ts`, `dependabot-tracker-progress.ts`, `ref_node_path`, `maintenance/maintenance.ts`, `knowledge.ts`, `cms-handoff/capture.ts`, `blocker-followups.ts`, `accessibility-sources.ts`, `Ticket`, `jira-time.ts`, `github-workflows.ts`, `plan-handoff.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `delivery-retry.ts`, `authorization.ts`, `dependency-bots/major-reservation.ts`, `investigations/ledger.ts`, `judge-resumes.ts`, `JiraIssuePublisher`, `scheduled-work.ts`, `process.ts`, `bot-redo/request.ts`, `promotion-pr.ts`, `features/commands.ts`, `features/commands.ts`, `bot-redo/ledger.ts`, `enrollment-gate.ts`, `hours-history.ts`, `project-graphql.ts`, `accounted-write.ts`, `paired-tests.ts`, `controller-runtime.ts`, `retire-backlogged.ts`, `original-evidence.ts`, `state-parts.ts`, `linked-pickup.ts`, `interrupted-work-recovery.ts`, `failed-native-archive.ts`, `publish-pr.ts`, `readiness/failed-check-diagnosis.ts`, `writer-admission.ts`, `classify-marked-commits.ts`, `github-delivery.ts`, `intent.ts`, `time-ledger.ts`, `it-specialist.ts`, `daily-cto.ts`, `.transition`, `assign-unowned-issue.ts`, `observe-github-merges.ts`, `run-accounting.ts`, `features/workflow.ts`, `sign-in-unpark.ts`, `scheduler.ts`, `assignment-poll-interval.ts`, `work.ts`, `readBoundedBytesNoFollowSync`, `pr-conversation-comment.ts`, `session-bridge.ts`, `time-scope.ts`, `cost-ledger.ts`, `observe-metadata-patch.ts`, `intake-owner.ts`, `ref_node_util`, `MaintenanceRun`, `workflow-audit/audit.ts`, `continue-access-only-plan.ts`, `currentAssignment`, `ref_zod`, `TicketJob`, `remove-candidate.ts`, `route-activation.ts`, `TeamMessage`, `vendor-readback-action.ts`, `continue-ownership-read.ts`, `track-alerts.ts`, `restart-writer.ts`, `delivery-scratch.ts`, `owned-artifact.ts`, `CommandFailure`, `observed.ts`, `create-candidate.ts`, `assignment-poll.ts`, `.emit`, `retrospective-facts.ts`, `HistoryRefusal`, `resume-control.ts`, `.getEffect`, `notifications.ts`, `SessionBridge`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `display-check.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06382978723404255 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `digest`, `retired-completion.ts`, `agents.ts`, `accept-stage-result.ts`, `pr-conversation-comment.ts`, `offices.ts`, `call-scope.ts`, `session-bridge.ts`, `cost-ledger.ts`, `OfficeProject`, `incidents/routes.ts`, `ref_node_fs`, `MaintenanceRun`, `deploy.ts`, `deployed-fixes.ts`, `.save`, `worker-runtime.ts`, `EffectIntent`, `continue-access-only-plan.ts`, `tracking-issue.ts`, `ref_node_sqlite`, `currentAssignment`, `jira-azure/issue-publication.ts`, `link-draft-issue.ts`, `checkedProjectKey`, `covered-alert/observe.ts`, `ref_zod`, `routing.ts`, `remove-candidate.ts`, `write-boundary.ts`, `admit-improvement.ts`, `authorize.ts`, `continue-ownership-read.ts`, `restart-writer.ts`, `ref_node_path`, `maintenance/maintenance.ts`, `knowledge.ts`, `CommandFailure`, `cms-handoff/capture.ts`, `accessibility-sources.ts`, `Ticket`, `jira-time.ts`, `create-candidate.ts`, `coordination.ts`, `command-registry.ts`, `Store`, `delivery-retry.ts`, `authorization.ts`, `.emit`, `retrospective-facts.ts`, `JiraIssuePublisher`, `original-git.ts`, `resume-control.ts`, `rate-limit-samples.ts`, `features/commands.ts`, `hours-history.ts`, `project-graphql.ts`, `notifications.ts`, `accounted-write.ts`, `source-scan-archive.ts`, `controller-runtime.ts`, `retire-backlogged.ts`, `SessionBridge`, `ref_node_fs`, `failed-native-archive.ts`, `publish-pr.ts`, `github-delivery.ts`, `deploy-command.ts`, `service-health.ts`, `intent.ts`, `time-ledger.ts`, `.transition`, `assign-unowned-issue.ts`, `observe-github-merges.ts`, `features/workflow.ts`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `sanitize` be split into smaller, more focused modules?**
  _Cohesion score 0.05303030303030303 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `recovery-read-scope.ts`, `sanitize`, `sign-in-unpark.ts`, `scheduler.ts`, `refusal-binding.ts`, `digest`, `readBoundedBytesNoFollowSync`, `run-retrospective.ts`, `resume-arrivals.ts`, `assignment-poll-interval.ts`, `accept-stage-result.ts`, `GitHubDelivery`, `call-scope.ts`, `retired-completion.ts`, `metadata-recheck-cards.ts`, `matchingOwner`, `stale-base-update.ts`, `officeTime`, `App.tsx`, `outbox.ts`, `ref_node_util`, `worker-runtime.ts`, `workflow-audit/audit.ts`, `shared.ts`, `ref_node_crypto`, `WorkTime`, `tracking-issue.ts`, `currentAssignment`, `routing.ts`, `ref_zod`, `link-draft-issue.ts`, `covered-alert/observe.ts`, `trial-pr-edit.ts`, `remove-candidate.ts`, `scan.ts`, `jira-to-do.ts`, `track-alerts.ts`, `stopped-record.ts`, `restart-writer.ts`, `dependabot-tracker-progress.ts`, `delivery-scratch.ts`, `ref_node_path`, `knowledge.ts`, `CommandFailure`, `Ticket`, `plan-competition.ts`, `create-candidate.ts`, `assignment-poll.ts`, `plan-handoff.ts`, `coordination.ts`, `Store`, `delivery-retry.ts`, `authorization.ts`, `dependency-bots/major-reservation.ts`, `scheduled-work.ts`, `HistoryRefusal`, `.getEffect`, `bot-redo/request.ts`, `bot-redo/ledger.ts`, `enrollment-gate.ts`, `project-graphql.ts`, `accounted-write.ts`, `paired-tests.ts`, `retire-backlogged.ts`, `failed-invocation.ts`, `original-evidence.ts`, `linked-pickup.ts`, `interrupted-work-recovery.ts`, `publish-pr.ts`, `readiness/failed-check-diagnosis.ts`, `writer-admission.ts`, `github-delivery.ts`, `it-specialist.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.032940251572327044 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05027755749405234 - nodes in this community are weakly interconnected._