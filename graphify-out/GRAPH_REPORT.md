# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1716 files · ~759,894 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9355 nodes · 42975 edges · 213 communities (202 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1340 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9a10f502`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- owner-merged-stopped.ts
- ref_node_path
- digest
- covered-alert/observe.ts
- index.tsx
- HistoryRefusal
- agents.ts
- learning-events.ts
- OfficeSnapshot
- run-retrospective.ts
- activeEffectId
- MapView.tsx
- officeTime
- worker-runtime.ts
- holdReason
- sanitize
- App.tsx
- index.ts
- resume-arrivals.ts
- jiraBinding
- features.ts
- ref_zod
- stopped-record.ts
- cx
- delivery-retry.ts
- metadata-recheck-cards.ts
- project-graphql.ts
- publish-pr.ts
- scheduled-captures.ts
- incidents/routes.ts
- currentAssignment
- deploy.ts
- OfficeScene.tsx
- github-check-selection.ts
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- jira-stage.ts
- source-review-evidence.ts
- coordination.ts
- pr-observation-graphql.ts
- intent.ts
- pilot-delivery.ts
- .transaction
- redactEvidence
- deploy-command.ts
- cms-handoff/capture.ts
- outbox.ts
- telemetry.ts
- .getEffect
- .emit
- transition-readback.ts
- workKey
- knowledge.ts
- state-parts.ts
- ref_node_crypto
- metered-runner.ts
- github-calls.ts
- time-scope.ts
- Store
- release-manifest.ts
- project-bindings.ts
- jiraBinding
- scheduled-captures.ts
- record-trigger.ts
- writer-admission.ts
- maintenance/maintenance.ts
- record-trigger.ts
- QuestionStepper.tsx
- TelemetryPanel.tsx
- source-scan-archive.ts
- ticket-evidence.ts
- GitHubDelivery
- github.ts
- LessonsPanel.tsx
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- rollback.ts
- write-boundary.ts
- backup-stores.ts
- shared.ts
- marker-correction.ts
- route-activation.ts
- dependencies.ts
- routing.ts
- it-specialist.ts
- daily-cto.ts
- scheduler.ts
- ServiceHealthPanel.tsx
- indeterminate
- OfficeSnapshot
- common.cjs
- weekly-rollup.ts
- github-readiness.ts
- merge-wiki-sync.cjs
- request.ts
- AssignmentKnowledge.tsx
- app-config.ts
- observe-github-merges.ts
- github-delivery.ts
- linked-pickup.ts
- service-health.ts
- credential-spans.ts
- quota-writer-attribution.ts
- cms-handoff/selection.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- api-routes.ts
- spawn-command.ts
- session-bridge.ts
- installation-token.ts
- routing.cjs
- session-context-client.ts
- projects.ts
- deploy-plan.ts
- on-merge-sync.cjs
- assignment-poll.ts
- trial-packet.ts
- original-git.ts
- archive-plan.cjs
- notifications.ts
- pr-conversation-comment.ts
- redact-evidence.ts
- transport.ts
- retry-entry.ts
- run-accounting.ts
- cost-ledger.ts
- poll-timings.ts
- security.ts
- session-bridge.ts
- harness-baseline.ts
- provider-observation.ts
- follow-production.ts
- change-scope.ts
- http/commands.ts
- validate_wiki_pr_body.cjs
- Engine
- recover-it-handoff.ts
- dependabot-tracker-timeline.ts
- dates.cjs
- session-context-file.ts
- DeploymentFence
- investigations/ledger.ts
- coordination-pump.ts
- session-scope.ts
- record-push.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- call-ledger.ts
- pr-transitions.ts
- readBoundedBytesNoFollowSync
- continue-ownership-read.ts
- timed-statements.ts
- readiness/failed-check-diagnosis.ts
- ProjectProgress
- source-review-boundary.ts
- command
- ref_node_child_process
- observe-prs.ts
- QuestionNotifications
- codex-rollout.ts
- commit-object.ts
- cms-handoff/ledger.ts
- push-credentials.ts
- serve-graph.cjs
- audit.ts
- reconcile-merges.cjs
- telemetry/report.ts
- refresh-issue-state.cjs
- release-marker-policy.ts
- detail-html.cjs
- restoreInPlace
- RecoveryReadEvidence
- spawn-command.ts
- session-coverage.ts
- DailyCTO.tsx
- pre-tool-vendor-readback.ts
- admit-improvement.ts
- work.ts
- accessibility-sources.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- release-identity.ts
- retire-backlogged.ts
- pnpm-age-violation.ts
- extract-worker.mjs
- inspect.ts
- restart-writer.ts
- unit-test-scope.mjs
- lesson-selection.ts
- excerpts.ts
- prewriter.ts
- reuse-quality.mjs
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- continue-access-only-plan.ts
- workflow-log/assignment.ts
- session-snapshot-cleanup.ts
- owned-artifact.ts
- interrupted-work-recovery.ts
- conflict-refresh-budget.ts
- incident-command.ts
- install-service.mjs
- document.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 662 edges
2. `TicketJob` - 401 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 215 edges
5. `command()` - 189 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 145 edges
9. `StageResult` - 144 edges
10. `workKey()` - 131 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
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
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`

## Communities (213 total, 11 thin omitted)

### Community 0 - "owner-merged-stopped.ts"
Cohesion: 0.18
Nodes (19): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet() (+11 more)

### Community 1 - "ref_node_path"
Cohesion: 0.03
Nodes (154): qualify(), ctoInputIdentityMatches(), ctoInputRecovered(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords (+146 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (125): parkUnadmittedMetadata(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+117 more)

### Community 3 - "covered-alert/observe.ts"
Cohesion: 0.07
Nodes (66): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row, coveredEffects() (+58 more)

### Community 4 - "index.tsx"
Cohesion: 0.05
Nodes (93): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+85 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (55): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+47 more)

### Community 6 - "agents.ts"
Cohesion: 0.04
Nodes (70): ConversationResultSchema, ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), SlackResultSchema (+62 more)

### Community 7 - "learning-events.ts"
Cohesion: 0.05
Nodes (67): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainOverlap, BrainGraph, BrainNote, BrainReader (+59 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (92): deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+84 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (53): acceptRetrospective(), BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), brainOverlap(), brainOverlapQuery(), clip() (+45 more)

### Community 10 - "activeEffectId"
Cohesion: 0.07
Nodes (78): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+70 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.04
Nodes (81): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+73 more)

### Community 12 - "officeTime"
Cohesion: 0.08
Nodes (85): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, Outbox() (+77 more)

### Community 13 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (40): candidateWorkspaceEnvironment(), assignmentSubject(), assertBriefingScope(), LOCAL_BINDINGS, CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES (+32 more)

### Community 14 - "holdReason"
Cohesion: 0.04
Nodes (123): metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), DECISION_KINDS, needsDecision(), RefusalPickupParkFailure (+115 more)

### Community 15 - "sanitize"
Cohesion: 0.05
Nodes (63): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+55 more)

### Community 16 - "App.tsx"
Cohesion: 0.06
Nodes (52): App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants, ElevatorPhase, floorVariants (+44 more)

### Community 17 - "index.ts"
Cohesion: 0.07
Nodes (29): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+21 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (64): admissible(), OWN_RECONCILIATION, STOPPED, canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility() (+56 more)

### Community 19 - "jiraBinding"
Cohesion: 0.08
Nodes (64): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+56 more)

### Community 20 - "features.ts"
Cohesion: 0.09
Nodes (27): DELAYS, MAX_EXECUTIONS, MAX_REPLANS, normalizeRound(), reviseLineage(), FeatureAttempt, FeatureAuthority, FeatureBaseline (+19 more)

### Community 21 - "ref_zod"
Cohesion: 0.08
Nodes (32): Result, BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, Handoff, independentBrainIssueHandoff() (+24 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.06
Nodes (68): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck (+60 more)

### Community 23 - "cx"
Cohesion: 0.13
Nodes (32): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), DrawerHeading() (+24 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (53): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+45 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (91): ProjectCard, CommentIntent, assertDeliveryMayMutate(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup() (+83 more)

### Community 26 - "project-graphql.ts"
Cohesion: 0.09
Nodes (63): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+55 more)

### Community 27 - "publish-pr.ts"
Cohesion: 0.08
Nodes (43): NOT_AT_TARGET, CARD_STATUS_QUERY, HarnessEffect, harnessEffect(), runGuard(), retryRead(), harnessStageResult(), receipt() (+35 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.07
Nodes (60): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+52 more)

### Community 29 - "incidents/routes.ts"
Cohesion: 0.10
Nodes (33): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+25 more)

### Community 30 - "currentAssignment"
Cohesion: 0.09
Nodes (43): readBoundResult(), inspect(), pendingQuotaWriter(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, deliveryHumanHeld() (+35 more)

### Community 31 - "deploy.ts"
Cohesion: 0.13
Nodes (33): abandon(), advance(), deploy(), exclusively(), append(), assertNext(), deployJournalPath(), DeployStepState (+25 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 33 - "github-check-selection.ts"
Cohesion: 0.13
Nodes (32): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+24 more)

### Community 34 - "incidents.ts"
Cohesion: 0.06
Nodes (63): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+55 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (46): settledSlackReadback(), slackRequestSettled(), vendorReadbackConversationHistory(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+38 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), followupReadOnly(), canFileGithubIssue() (+47 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "jira-stage.ts"
Cohesion: 0.06
Nodes (61): jiraReadbackPrompt(), plainResume(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructionsFor(), readbackDispatchGuidance(), REVIEW_FINDINGS_RULE, currentEnvironmentWait() (+53 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (62): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, issueLines(), issueSource(), matchesScannerObservation(), readBinding() (+54 more)

### Community 40 - "coordination.ts"
Cohesion: 0.05
Nodes (25): defaultPickupStatus(), savePickup(), withGitHubSource(), completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint() (+17 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (44): responseBody(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+36 more)

### Community 42 - "intent.ts"
Cohesion: 0.09
Nodes (35): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+27 more)

### Community 43 - "pilot-delivery.ts"
Cohesion: 0.07
Nodes (63): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+55 more)

### Community 44 - ".transaction"
Cohesion: 0.09
Nodes (53): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), assertEnrollable(), automaticIntakeWait(), reserveReplacement(), stageBudget() (+45 more)

### Community 45 - "redactEvidence"
Cohesion: 0.06
Nodes (65): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+57 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.08
Nodes (45): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+37 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (59): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+51 more)

### Community 48 - "outbox.ts"
Cohesion: 0.06
Nodes (59): currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox() (+51 more)

### Community 49 - "telemetry.ts"
Cohesion: 0.09
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+19 more)

### Community 50 - ".getEffect"
Cohesion: 0.07
Nodes (35): settleNotLanded(), rejectStalePromotions(), GitHubIssuePublisher, number(), same(), Issue, readVendorIssueCreator(), SavedCreate (+27 more)

### Community 51 - ".emit"
Cohesion: 0.06
Nodes (82): reconcileConversation(), recoverCTOInput(), activationAuditResponseSchema(), applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), reconcileActivation(), reconcileSourceConfiguration() (+74 more)

### Community 52 - "transition-readback.ts"
Cohesion: 0.09
Nodes (39): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+31 more)

### Community 53 - "workKey"
Cohesion: 0.08
Nodes (57): assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft(), routeReadyPostConflictPublication(), verifyInitialDraftConflictPreparation() (+49 more)

### Community 54 - "knowledge.ts"
Cohesion: 0.06
Nodes (44): Accepted, RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit (+36 more)

### Community 55 - "state-parts.ts"
Cohesion: 0.14
Nodes (13): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow, SavedSelection (+5 more)

### Community 56 - "ref_node_crypto"
Cohesion: 0.11
Nodes (32): packedConsumerPnpmRepair(), sha256(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight(), handoffBinding() (+24 more)

### Community 57 - "metered-runner.ts"
Cohesion: 0.09
Nodes (39): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+31 more)

### Community 58 - "github-calls.ts"
Cohesion: 0.10
Nodes (18): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential (+10 more)

### Community 59 - "time-scope.ts"
Cohesion: 0.11
Nodes (35): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), JiraWorklogAttempt, publishableEntry() (+27 more)

### Community 60 - "Store"
Cohesion: 0.06
Nodes (67): ConversationRetry, placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, pendingCoveredBinding() (+59 more)

### Community 61 - "release-manifest.ts"
Cohesion: 0.16
Nodes (18): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+10 more)

### Community 62 - "project-bindings.ts"
Cohesion: 0.07
Nodes (46): archiveOldReports(), RETAINED_REPORTS, attemptKnowledge(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+38 more)

### Community 63 - "jiraBinding"
Cohesion: 0.10
Nodes (19): JiraFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assignment (+11 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (51): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+43 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.11
Nodes (40): DeliverySlot, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona (+32 more)

### Community 66 - "writer-admission.ts"
Cohesion: 0.17
Nodes (28): admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop() (+20 more)

### Community 67 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (37): maintenancePolicies(), captureLearning(), captureMaintenanceStep(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+29 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+31 more)

### Community 69 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 70 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (37): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+29 more)

### Community 71 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (20): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+12 more)

### Community 72 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (35): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+27 more)

### Community 73 - "GitHubDelivery"
Cohesion: 0.07
Nodes (55): removeAdoptedClone(), observePrerequisites(), dispatchLeadAssessment(), GitHubDelivery, retireUnstartedDelivery(), Ownership, reconcileScopeRepairReadback(), scopeRepairRequestResolved() (+47 more)

### Community 74 - "github.ts"
Cohesion: 0.10
Nodes (23): GitHubMonitor, Field, issueBoardValue(), Option, Project, backgroundHold(), CORE_RESERVE, GRAPHQL_WORK (+15 more)

### Community 75 - "LessonsPanel.tsx"
Cohesion: 0.12
Nodes (29): lessonDecisionState(), OutboxLessonDecision(), evidenceText(), field(), jsonString(), opening(), LearningCoverage(), lessonIssueFeedback() (+21 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.09
Nodes (49): quotaLinkedPR(), openPullInventory(), CallCounts, boundGitHubRunner(), currentGitHubProject(), currentGitHubSource(), githubCli(), gitHubSourcePinned() (+41 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.17
Nodes (31): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl(), dispatchSecond() (+23 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.06
Nodes (60): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+52 more)

### Community 79 - "rollback.ts"
Cohesion: 0.09
Nodes (36): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), option(), realMachine() (+28 more)

### Community 80 - "write-boundary.ts"
Cohesion: 0.04
Nodes (94): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+86 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "shared.ts"
Cohesion: 0.05
Nodes (65): nextAttemptAt(), IntakeView, carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, Carried, findingsOwedToRetest() (+57 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.07
Nodes (60): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+52 more)

### Community 84 - "route-activation.ts"
Cohesion: 0.15
Nodes (29): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+21 more)

### Community 85 - "dependencies.ts"
Cohesion: 0.19
Nodes (16): coveredAuthority(), deliveryAdmission(), compatible(), dependencyEligibility(), DependencyStores, issueKey(), PrerequisiteSchema, validatePrerequisites() (+8 more)

### Community 86 - "routing.ts"
Cohesion: 0.09
Nodes (27): validModelSetting(), CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment (+19 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.15
Nodes (20): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+12 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.05
Nodes (43): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+35 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.08
Nodes (21): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+13 more)

### Community 90 - "ServiceHealthPanel.tsx"
Cohesion: 0.11
Nodes (31): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), nativeDeliveryResolved(), blockedSummary(), itAgent() (+23 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - "OfficeSnapshot"
Cohesion: 0.09
Nodes (27): checkpointWorkHistory(), runStatusLabels, SendMessage, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+19 more)

### Community 93 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 94 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (30): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+22 more)

### Community 95 - "github-readiness.ts"
Cohesion: 0.24
Nodes (12): approveMerge(), AdoptionBinding, assertAutomationAuthority(), finishLeadReview(), merge(), verifyPR(), mergeAuthorityNote(), assertHarnessMayMerge() (+4 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "request.ts"
Cohesion: 0.11
Nodes (49): observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), adoptionFor(), belongsTo(), matchesRedo() (+41 more)

### Community 98 - "AssignmentKnowledge.tsx"
Cohesion: 0.15
Nodes (18): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), documentText(), DocumentPreview(), empty (+10 more)

### Community 99 - "app-config.ts"
Cohesion: 0.14
Nodes (22): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+14 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 101 - "github-delivery.ts"
Cohesion: 0.04
Nodes (111): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute (+103 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (84): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+76 more)

### Community 103 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+15 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 105 - "quota-writer-attribution.ts"
Cohesion: 0.17
Nodes (17): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+9 more)

### Community 106 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "api-routes.ts"
Cohesion: 0.11
Nodes (28): implementationPreview(), implementationContinuationRoute(), goalHistory(), GoalInput, saveGoal(), PORT, ROOT, apiRoute() (+20 more)

### Community 110 - "spawn-command.ts"
Cohesion: 0.27
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+3 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 112 - "installation-token.ts"
Cohesion: 0.12
Nodes (19): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+11 more)

### Community 113 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.12
Nodes (4): InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 115 - "projects.ts"
Cohesion: 0.04
Nodes (73): project, [projectId, jobId, ...extra], [id, job, ...extra], project, [cmd,...rawArgs], AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt (+65 more)

### Community 116 - "deploy-plan.ts"
Cohesion: 0.17
Nodes (25): Body, DeploymentFenceState, fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken() (+17 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 118 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (71): Execute, retryCandidateCleanup(), promotionEffects(), reconcileBacklogPromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+63 more)

### Community 119 - "trial-packet.ts"
Cohesion: 0.12
Nodes (20): ProofComment, QualifyEntry, approvedEntry(), AppTrialPacket, bindPacket(), BoundTrial, common, digest (+12 more)

### Community 120 - "original-git.ts"
Cohesion: 0.12
Nodes (39): readQuotaCandidate(), Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+31 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 122 - "notifications.ts"
Cohesion: 0.10
Nodes (26): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+18 more)

### Community 123 - "pr-conversation-comment.ts"
Cohesion: 0.24
Nodes (12): REBASE, rebaseArgs(), rebaseComment(), checkedBox(), readBackRedo(), Execute, postPrComment(), prCommentArgs() (+4 more)

### Community 124 - "redact-evidence.ts"
Cohesion: 0.15
Nodes (15): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+7 more)

### Community 125 - "transport.ts"
Cohesion: 0.14
Nodes (20): auditGhOptions, logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+12 more)

### Community 126 - "retry-entry.ts"
Cohesion: 0.24
Nodes (18): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+10 more)

### Community 127 - "run-accounting.ts"
Cohesion: 0.12
Nodes (25): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, HELPER_STDOUT_MAX_BYTES, helperAccounting() (+17 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.10
Nodes (38): NOT_LANDED_SETTLE_MS, captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress() (+30 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 133 - "provider-observation.ts"
Cohesion: 0.08
Nodes (42): az(), correlatedBuild(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), Azure, azurePipelines(), outcome() (+34 more)

### Community 134 - "follow-production.ts"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 135 - "change-scope.ts"
Cohesion: 0.10
Nodes (36): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+28 more)

### Community 136 - "http/commands.ts"
Cohesion: 0.13
Nodes (24): configureNotices(), noticeState(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), normalizeStatement(), configureKnowledge(), declineLessonIssue() (+16 more)

### Community 137 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 139 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 140 - "dependabot-tracker-timeline.ts"
Cohesion: 0.18
Nodes (15): CommentReceipt, dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches() (+7 more)

### Community 141 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): Bound, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline (+6 more)

### Community 143 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 144 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (49): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow (+41 more)

### Community 145 - "coordination-pump.ts"
Cohesion: 0.16
Nodes (19): MergeNotifications, reconcileNoticeConfirmations(), admitQueuedReview(), dependencyCompletionKey(), BrainFollowup, reconcileContinuations(), dailyCheckpointRoute(), pruneCompletedReads() (+11 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+8 more)

### Community 147 - "record-push.ts"
Cohesion: 0.19
Nodes (14): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+6 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 150 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 151 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 152 - "pr-transitions.ts"
Cohesion: 0.30
Nodes (8): withGitHubOperation(), githubPRDescription(), closingDirectives(), restPR(), Api, terminalPRs(), GOAL_EVIDENCE_LIMITS, GitHubPR

### Community 153 - "readBoundedBytesNoFollowSync"
Cohesion: 0.29
Nodes (6): ghConfigIsCurrent(), byteIdentity(), readBoundedBytesNoFollowSync(), BinaryFileIdentity, ObserveBinaryWrite, WriteObservation

### Community 154 - "continue-ownership-read.ts"
Cohesion: 0.23
Nodes (14): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+6 more)

### Community 155 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 156 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.17
Nodes (21): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+13 more)

### Community 158 - "source-review-boundary.ts"
Cohesion: 0.24
Nodes (16): priorComparisons(), savedSourceEvidence(), readBoundedNoFollowSync(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 159 - "command"
Cohesion: 0.10
Nodes (12): PublishedPR, ControllerMachine, CONTROLLER_RUNTIME, ControllerStartCheck, START_CHECK_TIMEOUT_MS, DeployCommandOptions, ControllerLaunch, CommandRegistry (+4 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.13
Nodes (21): writeDetailHtml(), changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git() (+13 more)

### Community 161 - "observe-prs.ts"
Cohesion: 0.21
Nodes (18): resumeProviderReviews(), observe(), checksReadAgain(), applyReviewWait(), teamReviewedHead(), retireInactiveDeliveries(), conflictRefreshesUsed(), MAX_BASE_UPDATES (+10 more)

### Community 164 - "codex-rollout.ts"
Cohesion: 0.33
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 165 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 166 - "cms-handoff/ledger.ts"
Cohesion: 0.09
Nodes (38): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+30 more)

### Community 167 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "audit.ts"
Cohesion: 0.08
Nodes (44): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+36 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 174 - "detail-html.cjs"
Cohesion: 0.38
Nodes (4): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), createDetailIndex()

### Community 175 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 177 - "spawn-command.ts"
Cohesion: 0.16
Nodes (16): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), probeProcessGroup(), GIT_NETWORK, LIVE_PROVIDERS (+8 more)

### Community 179 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 180 - "DailyCTO.tsx"
Cohesion: 0.22
Nodes (13): officeDate(), CTOReview(), goalState, DailyCTO(), reviewStatus, goalKey(), GoalList(), card() (+5 more)

### Community 182 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (38): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+30 more)

### Community 183 - "admit-improvement.ts"
Cohesion: 0.20
Nodes (18): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+10 more)

### Community 184 - "work.ts"
Cohesion: 0.05
Nodes (62): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+54 more)

### Community 186 - "accessibility-sources.ts"
Cohesion: 0.08
Nodes (40): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding (+32 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 189 - "release-identity.ts"
Cohesion: 0.19
Nodes (15): releaseIdentity(), ActiveRelease, readActiveRelease(), BackupEntry, BackupInput, BackupInventory, backupStores(), INVENTORY_FILE (+7 more)

### Community 190 - "retire-backlogged.ts"
Cohesion: 0.11
Nodes (32): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+24 more)

### Community 191 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 195 - "restart-writer.ts"
Cohesion: 0.11
Nodes (38): quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+30 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "lesson-selection.ts"
Cohesion: 0.15
Nodes (16): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection, MAINTENANCE, MAX_LESSONS (+8 more)

### Community 198 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 199 - "prewriter.ts"
Cohesion: 0.25
Nodes (13): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion() (+5 more)

### Community 201 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 211 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 212 - "workflow-log/assignment.ts"
Cohesion: 0.29
Nodes (11): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt(), WorkflowLogAssignment (+3 more)

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 214 - "owned-artifact.ts"
Cohesion: 0.28
Nodes (10): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), acceptedCheckpointResult(), BoundedBytes, done(), readBoundedNoFollow() (+2 more)

### Community 215 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 218 - "conflict-refresh-budget.ts"
Cohesion: 0.36
Nodes (8): namedRepairIds(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished(), writerStages

### Community 221 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 222 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `owner-merged-stopped.ts`, `ref_node_path`, `digest`, `covered-alert/observe.ts`, `HistoryRefusal`, `agents.ts`, `learning-events.ts`, `run-retrospective.ts`, `activeEffectId`, `worker-runtime.ts`, `holdReason`, `sanitize`, `resume-arrivals.ts`, `jiraBinding`, `ref_zod`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `project-graphql.ts`, `publish-pr.ts`, `scheduled-captures.ts`, `currentAssignment`, `OfficeScene.tsx`, `scheduled-work.ts`, `blocker-followups.ts`, `jira-stage.ts`, `source-review-evidence.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `intent.ts`, `pilot-delivery.ts`, `.transaction`, `redactEvidence`, `cms-handoff/capture.ts`, `outbox.ts`, `.getEffect`, `.emit`, `transition-readback.ts`, `workKey`, `knowledge.ts`, `state-parts.ts`, `ref_node_crypto`, `time-scope.ts`, `project-bindings.ts`, `jiraBinding`, `scheduled-captures.ts`, `writer-admission.ts`, `maintenance/maintenance.ts`, `record-trigger.ts`, `ticket-evidence.ts`, `GitHubDelivery`, `github.ts`, `trial-comment.ts`, `jira-time.ts`, `rollback.ts`, `write-boundary.ts`, `shared.ts`, `marker-correction.ts`, `route-activation.ts`, `dependencies.ts`, `routing.ts`, `it-specialist.ts`, `daily-cto.ts`, `scheduler.ts`, `ServiceHealthPanel.tsx`, `indeterminate`, `OfficeSnapshot`, `weekly-rollup.ts`, `github-readiness.ts`, `request.ts`, `observe-github-merges.ts`, `github-delivery.ts`, `linked-pickup.ts`, `api-routes.ts`, `session-bridge.ts`, `session-context-client.ts`, `assignment-poll.ts`, `trial-packet.ts`, `original-git.ts`, `notifications.ts`, `pr-conversation-comment.ts`, `retry-entry.ts`, `run-accounting.ts`, `cost-ledger.ts`, `provider-observation.ts`, `follow-production.ts`, `http/commands.ts`, `Engine`, `recover-it-handoff.ts`, `dependabot-tracker-timeline.ts`, `investigations/ledger.ts`, `coordination-pump.ts`, `record-push.ts`, `continue-ownership-read.ts`, `readiness/failed-check-diagnosis.ts`, `ProjectProgress`, `source-review-boundary.ts`, `command`, `observe-prs.ts`, `QuestionNotifications`, `cms-handoff/ledger.ts`, `push-credentials.ts`, `pre-tool-vendor-readback.ts`, `admit-improvement.ts`, `work.ts`, `accessibility-sources.ts`, `retire-backlogged.ts`, `inspect.ts`, `restart-writer.ts`, `lesson-selection.ts`, `prewriter.ts`, `continue-access-only-plan.ts`, `workflow-log/assignment.ts`, `owned-artifact.ts`, `interrupted-work-recovery.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.03281997279627923 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `cost-ledger.ts`, `ref_node_path`, `digest`, `provider-observation.ts`, `agents.ts`, `change-scope.ts`, `learning-events.ts`, `http/commands.ts`, `Engine`, `activeEffectId`, `worker-runtime.ts`, `holdReason`, `index.ts`, `coordination-pump.ts`, `record-push.ts`, `jiraBinding`, `ref_zod`, `project-graphql.ts`, `publish-pr.ts`, `scheduled-captures.ts`, `ProjectProgress`, `incidents/routes.ts`, `continue-ownership-read.ts`, `currentAssignment`, `cms-handoff/ledger.ts`, `source-review-evidence.ts`, `coordination.ts`, `intent.ts`, `pilot-delivery.ts`, `redactEvidence`, `deploy-command.ts`, `cms-handoff/capture.ts`, `.getEffect`, `.emit`, `transition-readback.ts`, `pre-tool-vendor-readback.ts`, `admit-improvement.ts`, `ref_node_crypto`, `metered-runner.ts`, `accessibility-sources.ts`, `Store`, `release-manifest.ts`, `retire-backlogged.ts`, `jiraBinding`, `project-bindings.ts`, `restart-writer.ts`, `maintenance/maintenance.ts`, `source-scan-archive.ts`, `ticket-evidence.ts`, `GitHubDelivery`, `github.ts`, `recovery-read-scope.ts`, `jira-time.ts`, `rollback.ts`, `write-boundary.ts`, `marker-correction.ts`, `continue-access-only-plan.ts`, `dependencies.ts`, `routing.ts`, `weekly-rollup.ts`, `github-readiness.ts`, `observe-github-merges.ts`, `github-delivery.ts`, `service-health.ts`, `api-routes.ts`, `session-bridge.ts`, `projects.ts`, `deploy-plan.ts`, `original-git.ts`, `notifications.ts`, `pr-conversation-comment.ts`, `redact-evidence.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.047583420619482265 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `Store` to `owner-merged-stopped.ts`, `ref_node_path`, `digest`, `covered-alert/observe.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `activeEffectId`, `officeTime`, `holdReason`, `sanitize`, `coordination-pump.ts`, `resume-arrivals.ts`, `record-push.ts`, `ref_zod`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `project-graphql.ts`, `publish-pr.ts`, `readiness/failed-check-diagnosis.ts`, `ProjectProgress`, `currentAssignment`, `github-check-selection.ts`, `observe-prs.ts`, `scheduled-work.ts`, `pilot-delivery.ts`, `outbox.ts`, `.emit`, `workKey`, `retire-backlogged.ts`, `inspect.ts`, `writer-admission.ts`, `restart-writer.ts`, `record-trigger.ts`, `prewriter.ts`, `GitHubDelivery`, `recovery-read-scope.ts`, `write-boundary.ts`, `shared.ts`, `marker-correction.ts`, `workflow-log/assignment.ts`, `dependencies.ts`, `owned-artifact.ts`, `interrupted-work-recovery.ts`, `it-specialist.ts`, `routing.ts`, `conflict-refresh-budget.ts`, `scheduler.ts`, `ServiceHealthPanel.tsx`, `github-readiness.ts`, `request.ts`, `observe-github-merges.ts`, `github-delivery.ts`, `linked-pickup.ts`, `assignment-poll.ts`, `original-git.ts`, `retry-entry.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `covered-alert/observe.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0712962962962963 - nodes in this community are weakly interconnected._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04932472108044627 - nodes in this community are weakly interconnected._