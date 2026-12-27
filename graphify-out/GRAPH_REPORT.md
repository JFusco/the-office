# Graph Report - the-office  (2026-12-27)

## Corpus Check
- 2007 files · ~910,373 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11041 nodes · 52302 edges · 221 communities (213 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1517 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `015fb71a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- supersedingDelivery
- accept-stage-result.ts
- board-preflight.ts
- .activeClaims
- decide-review.ts
- retire-backlogged.ts
- Ticket
- InspectorContent.tsx
- resume-arrivals.ts
- features.ts
- run-retrospective.ts
- it-request.ts
- OfficeSnapshot
- project-bindings.ts
- delivery-retry.ts
- ticket-stage-runner.ts
- sanitize
- identity-runtime.ts
- park-writes.ts
- features/commands.ts
- index.tsx
- linked-pickup.ts
- worker-runtime.ts
- Execute
- ref_node_fs
- github/issue-publication.ts
- source-review-evidence.ts
- incidents/routes.ts
- .save
- App.tsx
- trial-comment.ts
- recovery-read-scope.ts
- constellation-runtime.ts
- review-dependencies.ts
- review-dependencies.ts
- assignment-poll.ts
- conversations/conversations.ts
- qa/assignment.ts
- conversations/conversations.ts
- activeEffectId
- process.ts
- route-activation.ts
- retrospective-subject.ts
- holdReason
- DrawerTopic.tsx
- index.ts
- knowledge/routes.ts
- trial-pr-edit.ts
- restart-writer.ts
- deploy.ts
- observe-github-merges.ts
- cms-handoff/capture.ts
- credential-spans.ts
- stopped-record.ts
- model-launches/inventory.ts
- config.ts
- blocker-followups.ts
- GitHubOperations
- github-delivery.ts
- accessibility-sources.ts
- scheduled-captures.ts
- incidents.ts
- expired-refusal.ts
- quota/effects.ts
- ticket-evidence.ts
- cms-handoff/ledger.ts
- OfficeProject
- it-specialist.ts
- Store
- snapshot-stores.ts
- covered-alert/observe.ts
- pr-observation-graphql.ts
- admit-repair-waits.ts
- officeTime
- command
- common.cjs
- marker-correction.ts
- PeoplePanel.tsx
- reconcileGitHubWrite
- daily-cto.ts
- write-boundary.ts
- useOfficePreferences.ts
- run.ts
- ITFollowUps.tsx
- observed.ts
- deploy-command.ts
- read-only-stop.ts
- MaintenanceRun
- source-review-boundary.ts
- provider-observation.ts
- rate-limit-samples.ts
- TelemetryPanel.tsx
- handoff-admission.ts
- ref_node_fs
- agents.ts
- call-outcome.ts
- promotion-pr.ts
- Coordinator
- admit-improvement.ts
- readRepo
- offices.ts
- state-parts.ts
- close-office-improvement.ts
- engine.ts
- hours-history.ts
- return-to-pickup.ts
- board-recovery-draft.ts
- repair.ts
- team-conversation-pump.ts
- source-scan-archive.ts
- security.ts
- weekly-rollup.ts
- app-config.ts
- session-bridge.ts
- writer-admission.ts
- RecoveryReadEvidence
- indeterminate
- admit.ts
- scheduler.ts
- sign-in-unpark.ts
- readiness/failed-check-diagnosis.ts
- redact-evidence.ts
- session-context-client.ts
- ref_node_child_process
- pr-transitions.ts
- merge-wiki-sync.cjs
- operator-restart.ts
- dates.cjs
- DeploymentFence
- Execute
- interrupted-work-recovery.ts
- TicketJob
- ref_node_crypto
- telemetry/report.ts
- jira-time.ts
- track-alerts.ts
- service-health.ts
- run-accounting.ts
- cost-ledger.ts
- digest
- session-context-client.ts
- windowFor
- run-inventory-agreement.ts
- push-credentials.ts
- resume-control.ts
- coordination.ts
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- publish-pr.ts
- seeded-office-lessons.ts
- ProjectProgress
- .transaction
- schema-refusal.ts
- github-readiness.ts
- recorded-gh-command.ts
- request.ts
- control-store.ts
- plans.cjs
- resolve-recipient.ts
- proof-comment.ts
- work.ts
- shared.ts
- Offices
- stage-instructions.ts
- notifications.ts
- session-scope.ts
- EffectIntent
- assignment-prompt.ts
- project-graphql.ts
- wiki-graph.cjs
- http/commands.ts
- ref_zod
- lesson-issue-ready.ts
- intake-owner.ts
- workflow-audit/audit.ts
- validate-stage.ts
- tracking-issue.ts
- retired-links.cjs
- unit-test-scope.mjs
- GitHubDelivery
- original-git.ts
- excerpts.ts
- pnpm-age-violation.ts
- release-marker-policy.ts
- original-evidence.ts
- telemetry.ts
- readBoundedBytesNoFollowSync
- compare-handoffs.ts
- reuse-quality.mjs
- maintenance/maintenance.ts
- action-facts.ts
- record-push.ts
- retired-links.cjs
- judge-resumes.ts
- owned-artifact.ts
- scan.ts
- controller-runtime.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- spawn-command.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- workKey
- session-snapshot-cleanup.ts
- wait-idle.ts
- backlog-promotion.ts
- remove-candidate.ts
- publisher-wait.ts
- metadata-park-words.ts
- SessionBridge
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- restoreInPlace
- missed-board-history.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 785 edges
2. `TicketJob` - 473 edges
3. `digest()` - 409 edges
4. `GitHubDelivery` - 255 edges
5. `command()` - 219 edges
6. `holdReason()` - 205 edges
7. `currentAssignment()` - 191 edges
8. `workKey()` - 170 edges
9. `StageResult` - 159 edges
10. `OfficeSnapshot` - 158 edges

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
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (221 total, 8 thin omitted)

### Community 0 - "supersedingDelivery"
Cohesion: 0.23
Nodes (11): finishLegacyItReadback(), finishSupersededReadback(), projectSlackDeliveries(), settleRequestedSlackReplacement(), settledSlackReadback(), Input, supersedeSlackDelivery(), replacementContext() (+3 more)

### Community 1 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (112): currentBoundWorker(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), legacyRecovery() (+104 more)

### Community 2 - "board-preflight.ts"
Cohesion: 0.10
Nodes (56): hasOrdinaryLaneWrite(), protectedAlertOriginal(), restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation(), blockedBoardEpisodeId() (+48 more)

### Community 3 - ".activeClaims"
Cohesion: 0.08
Nodes (40): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+32 more)

### Community 4 - "decide-review.ts"
Cohesion: 0.05
Nodes (114): pendingQuotaBaseRecovery(), reviewedImplementer(), RefusalPickupParkFailure, assertRecoveredImplementationApproach(), stopReason(), byteDigest(), pathWithin(), readReviewBytes() (+106 more)

### Community 5 - "retire-backlogged.ts"
Cohesion: 0.09
Nodes (47): initialBacklog(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), CandidateRemoval, notOwned(), removeCandidate(), cleanupRetiredCheckouts() (+39 more)

### Community 6 - "Ticket"
Cohesion: 0.04
Nodes (87): ctoChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, PICKUP_CHAT, PickupSchema (+79 more)

### Community 7 - "InspectorContent.tsx"
Cohesion: 0.07
Nodes (57): OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), FeatureConversation(), ApprovalPreview(), loadPreview() (+49 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (69): canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+61 more)

### Community 9 - "features.ts"
Cohesion: 0.09
Nodes (38): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+30 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (104): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+96 more)

### Community 11 - "it-request.ts"
Cohesion: 0.16
Nodes (33): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), send(), certainReceipts(), ConversationState (+25 more)

### Community 12 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (91): deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+83 more)

### Community 13 - "project-bindings.ts"
Cohesion: 0.10
Nodes (36): archiveOldReports(), RETAINED_REPORTS, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+28 more)

### Community 14 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (58): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+50 more)

### Community 15 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (76): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+68 more)

### Community 16 - "sanitize"
Cohesion: 0.07
Nodes (91): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+83 more)

### Community 17 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (22): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+14 more)

### Community 18 - "park-writes.ts"
Cohesion: 0.12
Nodes (45): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), startMetadataParkReadBack(), advanceHistoricalPark(), inspectMetadataPark() (+37 more)

### Community 19 - "features/commands.ts"
Cohesion: 0.13
Nodes (47): commandFeature(), reviewQuestions(), CaptureRequest, captureRequest(), failCapture(), saveCaptureRequest(), AssessmentEpisode, DELAYS (+39 more)

### Community 20 - "index.tsx"
Cohesion: 0.04
Nodes (115): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, authors, MemoryRow(), Thread() (+107 more)

### Community 21 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (75): deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext, IntakeRequest (+67 more)

### Community 22 - "worker-runtime.ts"
Cohesion: 0.03
Nodes (125): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), knowledgeActivity(), AssignmentHints, assignmentQuery(), common, problems, products (+117 more)

### Community 23 - "Execute"
Cohesion: 0.15
Nodes (36): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+28 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (51): INVENTORY_FILE, deployLockPath(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+43 more)

### Community 25 - "github/issue-publication.ts"
Cohesion: 0.05
Nodes (49): GitHubFeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+41 more)

### Community 26 - "source-review-evidence.ts"
Cohesion: 0.04
Nodes (91): original(), baseline, BaselineClaim, checkSourceComparison(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding() (+83 more)

### Community 27 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (121): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), CompareMemory, compareMemory() (+113 more)

### Community 28 - ".save"
Cohesion: 0.07
Nodes (72): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+64 more)

### Community 29 - "App.tsx"
Cohesion: 0.06
Nodes (54): activity, modes, TeamSettings(), TrialSummary(), releaseSoundEvents, themeColor, App(), BrainWorkspace (+46 more)

### Community 30 - "trial-comment.ts"
Cohesion: 0.11
Nodes (40): ProofComment, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitBound() (+32 more)

### Community 31 - "recovery-read-scope.ts"
Cohesion: 0.09
Nodes (47): graphqlCounts(), boundGitHubRunner(), currentGitHubOperation(), currentGitHubProject(), currentGitHubSource(), githubCli(), GitHubOperation, gitHubSourcePinned() (+39 more)

### Community 32 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 33 - "review-dependencies.ts"
Cohesion: 0.09
Nodes (45): controllerStartFailure(), controllerOf(), deploy(), exclusively(), unfinishedDeployments(), Commit, DeployOutcome, DeployStatus (+37 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (66): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+58 more)

### Community 35 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (65): currentOutbox(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), openDependabotPulls(), adoptDependencyBot() (+57 more)

### Community 36 - "conversations/conversations.ts"
Cohesion: 0.10
Nodes (17): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+9 more)

### Community 37 - "qa/assignment.ts"
Cohesion: 0.10
Nodes (32): stagePrompt(), METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same() (+24 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (58): outboxSummary(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+50 more)

### Community 39 - "activeEffectId"
Cohesion: 0.10
Nodes (43): hasLaneEffect(), readBackLegacyLane(), Route, activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard() (+35 more)

### Community 40 - "process.ts"
Cohesion: 0.11
Nodes (28): featureItemComplete(), reconcileFeatureCompletion(), automaticIntakeWait(), helperTelemetry(), automaticEnabled(), automaticFeature(), privateDraftWait(), recoveryHeld() (+20 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.07
Nodes (51): ActiveEntry, GitHubAppConfig, RouteEntry, prEditProofRefusal(), githubIdentity(), discoveryAuthors(), appHistory(), bindingMatches() (+43 more)

### Community 42 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (53): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+45 more)

### Community 43 - "holdReason"
Cohesion: 0.03
Nodes (197): closeoutReceipt(), creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership (+189 more)

### Community 44 - "DrawerTopic.tsx"
Cohesion: 0.15
Nodes (26): createConversationDrafts(), SendMessage, BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), InspectorProps, breadcrumb() (+18 more)

### Community 45 - "index.ts"
Cohesion: 0.05
Nodes (64): alertScanHealth(), resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+56 more)

### Community 46 - "knowledge/routes.ts"
Cohesion: 0.11
Nodes (19): knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode, GraphPage (+11 more)

### Community 47 - "trial-pr-edit.ts"
Cohesion: 0.10
Nodes (37): PIN_COURIER_PR_QUERY, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive (+29 more)

### Community 48 - "restart-writer.ts"
Cohesion: 0.10
Nodes (40): quotaEffects(), readQuotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+32 more)

### Community 49 - "deploy.ts"
Cohesion: 0.09
Nodes (60): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+52 more)

### Community 50 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 51 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (60): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+52 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.08
Nodes (51): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, LANES (+43 more)

### Community 54 - "model-launches/inventory.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 55 - "config.ts"
Cohesion: 0.14
Nodes (46): automaticPickupStatus(), bindFeature(), currentApproval(), enrolled(), assessmentSignal(), failEvidenceCapture(), captureRequests(), requestCapture() (+38 more)

### Community 56 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (51): vendorReadbackConversationHistory(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest() (+43 more)

### Community 57 - "GitHubOperations"
Cohesion: 0.33
Nodes (4): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint()

### Community 58 - "github-delivery.ts"
Cohesion: 0.04
Nodes (161): runHarnessStage(), finishMetadataPark(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+153 more)

### Community 59 - "accessibility-sources.ts"
Cohesion: 0.11
Nodes (38): disqualifiedPlacements, initialBacklogStatus(), observeSourceComparison(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding (+30 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.07
Nodes (49): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest() (+41 more)

### Community 61 - "incidents.ts"
Cohesion: 0.07
Nodes (64): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), identity(), reserved (+56 more)

### Community 62 - "expired-refusal.ts"
Cohesion: 0.09
Nodes (30): expiredRefusal(), requireAssignedCandidate(), requireEmptyWriter(), settledOriginalBoard(), accountKey(), currentSubscription(), Subscription, Options (+22 more)

### Community 63 - "quota/effects.ts"
Cohesion: 0.12
Nodes (27): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, PollOutcome, ReadVerdict (+19 more)

### Community 64 - "ticket-evidence.ts"
Cohesion: 0.08
Nodes (47): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), assetDownloader(), attachmentKind() (+39 more)

### Community 65 - "cms-handoff/ledger.ts"
Cohesion: 0.11
Nodes (33): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+25 more)

### Community 66 - "OfficeProject"
Cohesion: 0.06
Nodes (60): AlertContext, autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig() (+52 more)

### Community 67 - "it-specialist.ts"
Cohesion: 0.11
Nodes (30): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), partialLocalCleanupKey() (+22 more)

### Community 68 - "Store"
Cohesion: 0.04
Nodes (95): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+87 more)

### Community 69 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 70 - "covered-alert/observe.ts"
Cohesion: 0.14
Nodes (35): [id, job, ...extra], project, OwnerCloseoutBoard, assessOriginal(), privatePath(), coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent() (+27 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 72 - "admit-repair-waits.ts"
Cohesion: 0.21
Nodes (14): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+6 more)

### Community 73 - "officeTime"
Cohesion: 0.06
Nodes (120): OfficeProposal, WeeklyRollup, clockOptions, day, Instant, milliseconds, minutes, officeDate() (+112 more)

### Community 74 - "command"
Cohesion: 0.08
Nodes (21): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+13 more)

### Community 75 - "common.cjs"
Cohesion: 0.11
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 76 - "marker-correction.ts"
Cohesion: 0.07
Nodes (61): CheckoutMismatch, readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection() (+53 more)

### Community 77 - "PeoplePanel.tsx"
Cohesion: 0.12
Nodes (36): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+28 more)

### Community 78 - "reconcileGitHubWrite"
Cohesion: 0.15
Nodes (23): boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard() (+15 more)

### Community 79 - "daily-cto.ts"
Cohesion: 0.08
Nodes (34): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats() (+26 more)

### Community 80 - "write-boundary.ts"
Cohesion: 0.17
Nodes (19): operatorRollbackCredential(), GitHubIdentityRuntime, canonicalDigest(), appToken(), bindingOf(), changeDigest(), claimRefusal(), executeGitHubWrite() (+11 more)

### Community 81 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 82 - "run.ts"
Cohesion: 0.12
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+18 more)

### Community 83 - "ITFollowUps.tsx"
Cohesion: 0.14
Nodes (19): assignmentDiagnostics(), diagnosticContext(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason(), itAgent() (+11 more)

### Community 84 - "observed.ts"
Cohesion: 0.06
Nodes (68): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+60 more)

### Community 85 - "deploy-command.ts"
Cohesion: 0.12
Nodes (31): ActiveRelease, readActiveRelease(), CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+23 more)

### Community 86 - "read-only-stop.ts"
Cohesion: 0.11
Nodes (31): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+23 more)

### Community 87 - "MaintenanceRun"
Cohesion: 0.06
Nodes (69): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair (+61 more)

### Community 88 - "source-review-boundary.ts"
Cohesion: 0.14
Nodes (23): sourceGap, coverage, readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha() (+15 more)

### Community 89 - "provider-observation.ts"
Cohesion: 0.12
Nodes (28): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+20 more)

### Community 90 - "rate-limit-samples.ts"
Cohesion: 0.07
Nodes (32): bindGitHubRunner(), Runner, GitHubCalls, GraphqlAnswer, graphqlAnswer(), responseBody(), AppPrincipals, AppReadiness (+24 more)

### Community 91 - "TelemetryPanel.tsx"
Cohesion: 0.08
Nodes (43): args, build, buildDisplay, confirmed, TelemetryReport, displayAgentTask(), withoutElapsed(), LiveAgentTask() (+35 more)

### Community 92 - "handoff-admission.ts"
Cohesion: 0.12
Nodes (31): actionKey(), bound(), CATEGORIZED, claimed(), Entry, episodeAt(), executing(), Execution (+23 more)

### Community 93 - "ref_node_fs"
Cohesion: 0.11
Nodes (21): [cmd,...rawArgs], runningRevision(), runningRevision(), AppTrialCommandIO, runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+13 more)

### Community 94 - "agents.ts"
Cohesion: 0.04
Nodes (70): followupReadOnly(), itChatPrompt(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, PrerequisitesSchema (+62 more)

### Community 95 - "call-outcome.ts"
Cohesion: 0.14
Nodes (19): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, failed() (+11 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 97 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 98 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (92): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+84 more)

### Community 99 - "readRepo"
Cohesion: 0.08
Nodes (57): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+49 more)

### Community 100 - "offices.ts"
Cohesion: 0.11
Nodes (19): ConversationRetry, reconcileConversation(), discoveryPrompt(), planPrompt(), AssessmentSignals, planningContext(), confirmBrief(), FeaturePlanningBindings (+11 more)

### Community 101 - "state-parts.ts"
Cohesion: 0.09
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 102 - "close-office-improvement.ts"
Cohesion: 0.20
Nodes (17): displayDescendant(), inHistoryOf(), regression(), onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub() (+9 more)

### Community 103 - "engine.ts"
Cohesion: 0.07
Nodes (13): noQuotaHold, ResumeProject, AzureMonitor, checkMail(), drainMail(), requestMail(), enableNightly(), ingest() (+5 more)

### Community 104 - "hours-history.ts"
Cohesion: 0.08
Nodes (39): Finding, Attempt, spentHours(), ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection() (+31 more)

### Community 105 - "return-to-pickup.ts"
Cohesion: 0.20
Nodes (17): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+9 more)

### Community 106 - "board-recovery-draft.ts"
Cohesion: 0.27
Nodes (12): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), verifiedSuccessorForCloseout(), harnessStageResult(), receipt(), BoardRecoveryConflict (+4 more)

### Community 107 - "repair.ts"
Cohesion: 0.07
Nodes (70): Source, safeOrigin(), Checks, ChecksForHead, labels, Observation, observations(), terminal (+62 more)

### Community 108 - "team-conversation-pump.ts"
Cohesion: 0.09
Nodes (41): assertConversationReadback(), consultDeliveryTeam(), validateDiscussionHelp(), pump(), githubPRDescription(), collectCTOFacts(), boundedIntake(), boundedJobs() (+33 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 110 - "security.ts"
Cohesion: 0.04
Nodes (85): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+77 more)

### Community 111 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (45): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons() (+37 more)

### Community 112 - "app-config.ts"
Cohesion: 0.29
Nodes (15): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+7 more)

### Community 113 - "session-bridge.ts"
Cohesion: 0.11
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 114 - "writer-admission.ts"
Cohesion: 0.17
Nodes (29): pendingCoveredBinding(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+21 more)

### Community 116 - "indeterminate"
Cohesion: 0.10
Nodes (42): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), assertSingleRoot() (+34 more)

### Community 117 - "admit.ts"
Cohesion: 0.11
Nodes (37): NOT_LANDED_SETTLE_MS, settleNotLanded(), costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+29 more)

### Community 118 - "scheduler.ts"
Cohesion: 0.13
Nodes (16): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+8 more)

### Community 119 - "sign-in-unpark.ts"
Cohesion: 0.19
Nodes (17): MAX_SIGN_IN_UNPARKS, hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState (+9 more)

### Community 120 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (31): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+23 more)

### Community 121 - "redact-evidence.ts"
Cohesion: 0.16
Nodes (13): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+5 more)

### Community 122 - "session-context-client.ts"
Cohesion: 0.09
Nodes (24): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan (+16 more)

### Community 123 - "ref_node_child_process"
Cohesion: 0.09
Nodes (29): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), changedPaths(), { execFileSync }, files (+21 more)

### Community 124 - "pr-transitions.ts"
Cohesion: 0.39
Nodes (6): withGitHubOperation(), closingDirectives(), restPR(), Api, terminalPRs(), GitHubPR

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 126 - "operator-restart.ts"
Cohesion: 0.26
Nodes (11): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), publicationRefs() (+3 more)

### Community 127 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 128 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 129 - "Execute"
Cohesion: 0.22
Nodes (6): boundedOutput(), HistoryBudget, closure(), comment(), ClassifyInput, Execute

### Community 130 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 131 - "TicketJob"
Cohesion: 0.03
Nodes (119): BasePreflightBoardRetry, scratchInstructions(), removeAdoptedClone(), recoverSuccessorPublication(), namedRepairIds(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+111 more)

### Community 132 - "ref_node_crypto"
Cohesion: 0.24
Nodes (11): packedConsumerPnpmRepair(), sha256(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic() (+3 more)

### Community 133 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 134 - "jira-time.ts"
Cohesion: 0.07
Nodes (50): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+42 more)

### Community 135 - "track-alerts.ts"
Cohesion: 0.16
Nodes (20): Attempt, beginAlertScan(), History, observations, Phase, ALERT_SCAN_INTERVAL_MS, alertScanDue(), alertScanWindow() (+12 more)

### Community 136 - "service-health.ts"
Cohesion: 0.08
Nodes (32): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+24 more)

### Community 137 - "run-accounting.ts"
Cohesion: 0.07
Nodes (49): BoundedRead, done(), readBoundedNoFollow(), attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+41 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 139 - "digest"
Cohesion: 0.03
Nodes (163): recoverCTOInput(), readBoundRecovery(), readBoundResult(), inspect(), outputs, pendingQuotaWriter(), assertOriginal(), assertQuotaEffectsSettled() (+155 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.15
Nodes (23): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+15 more)

### Community 141 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 142 - "run-inventory-agreement.ts"
Cohesion: 0.36
Nodes (6): PROVIDER_CLOCK_SKEW_MS, sameProviderInstant(), conclusions, hasKnownRunState(), runInventoryAgreement(), RunRead

### Community 143 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 144 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 145 - "coordination.ts"
Cohesion: 0.08
Nodes (55): compatible(), dependencyCompletionKey(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites(), prerequisitesMet(), REFUSAL_RETRY_MS (+47 more)

### Community 146 - "routing.cjs"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.20
Nodes (14): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 150 - "publish-pr.ts"
Cohesion: 0.16
Nodes (18): checkCompetingCheckout(), publicationClosingQuery, publishedClosingIssues(), createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict, PRContent, assertCandidate() (+10 more)

### Community 151 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 153 - ".transaction"
Cohesion: 0.06
Nodes (62): approveFeature(), createFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath() (+54 more)

### Community 154 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 155 - "github-readiness.ts"
Cohesion: 0.07
Nodes (66): findingsBlock(), resumeProviderReviews(), observe(), approveMerge(), guardBoardMerge(), CurrentChecksFailed, checksFailed(), checksPassed() (+58 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.12
Nodes (36): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+28 more)

### Community 157 - "request.ts"
Cohesion: 0.05
Nodes (100): accountedWrite(), publishedHead(), sha(), deliveryHumanHeld(), majorBranch(), majorIdentityRefusal(), majorTurn(), MISSING_NATIVE_LINK (+92 more)

### Community 158 - "control-store.ts"
Cohesion: 0.08
Nodes (19): DailyCTO, reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports, WAITING, waitingReport(), Clock (+11 more)

### Community 159 - "plans.cjs"
Cohesion: 0.18
Nodes (20): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+12 more)

### Community 160 - "resolve-recipient.ts"
Cohesion: 0.17
Nodes (14): DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search, searchIds() (+6 more)

### Community 161 - "proof-comment.ts"
Cohesion: 0.33
Nodes (14): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+6 more)

### Community 162 - "work.ts"
Cohesion: 0.08
Nodes (29): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), effectiveCause(), REPLACED (+21 more)

### Community 163 - "shared.ts"
Cohesion: 0.04
Nodes (100): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), priorConversationResolution() (+92 more)

### Community 164 - "Offices"
Cohesion: 0.16
Nodes (4): connectInitiative(), recoveryReadProject(), Offices, markCaptureStart()

### Community 165 - "stage-instructions.ts"
Cohesion: 0.50
Nodes (4): BOARD_RULE, DECISION_RULE, implementInstruction(), canProposePlan()

### Community 166 - "notifications.ts"
Cohesion: 0.08
Nodes (34): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+26 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): claudeScopeParser(), claudeSessionScope(), LiveSession, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 169 - "EffectIntent"
Cohesion: 0.14
Nodes (25): CommentReceipt, dependabotTrackerEffects(), TrackerEffects, verifiedEffect(), botEditor(), comparePatchHistory(), matchesPatchTarget(), Write (+17 more)

### Community 170 - "assignment-prompt.ts"
Cohesion: 0.15
Nodes (18): concernsInvestigation(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), contextPacket() (+10 more)

### Community 171 - "project-graphql.ts"
Cohesion: 0.13
Nodes (46): recheckBasePreflight(), Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane(), cardsAtStatus() (+38 more)

### Community 172 - "wiki-graph.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, slash(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+21 more)

### Community 174 - "http/commands.ts"
Cohesion: 0.05
Nodes (81): configureNotices(), bindDiscoveryResume(), DiscoveryResumeInput, scopeNote(), requeueWaitedImplement(), authorityPath(), grantDirectory(), grant (+73 more)

### Community 175 - "ref_zod"
Cohesion: 0.05
Nodes (62): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+54 more)

### Community 176 - "lesson-issue-ready.ts"
Cohesion: 0.35
Nodes (9): firstLane(), instruction(), LaneMove, move(), readyLessonIssue(), readyPendingLessonIssues(), settle(), tryReadyLessonIssue() (+1 more)

### Community 179 - "intake-owner.ts"
Cohesion: 0.38
Nodes (8): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), maintenanceSuperseded()

### Community 180 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (44): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+36 more)

### Community 181 - "validate-stage.ts"
Cohesion: 0.11
Nodes (24): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+16 more)

### Community 182 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (64): readBackOrThrow(), retryRead(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue() (+56 more)

### Community 183 - "retired-links.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 184 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 185 - "GitHubDelivery"
Cohesion: 0.04
Nodes (69): CARD_STATUS_QUERY, DeliveryAuthorityInput, GitHubDelivery, CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), assertDraftClaimHistory() (+61 more)

### Community 186 - "original-git.ts"
Cohesion: 0.14
Nodes (35): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+27 more)

### Community 187 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 188 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 192 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 193 - "telemetry.ts"
Cohesion: 0.09
Nodes (30): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+22 more)

### Community 195 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (38): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile() (+30 more)

### Community 196 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 198 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (57): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance (+49 more)

### Community 199 - "action-facts.ts"
Cohesion: 0.19
Nodes (16): planningRejection(), ActionFact, ActionStores, currentContract(), finding(), readback, Source, stoppedAction() (+8 more)

### Community 200 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 202 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (45): absent(), IncidentLedger, isOpen(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress() (+37 more)

### Community 207 - "owned-artifact.ts"
Cohesion: 0.13
Nodes (22): isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), originalQuotaReceipts(), readWriterReceipts(), read() (+14 more)

### Community 209 - "scan.ts"
Cohesion: 0.14
Nodes (18): RequestContext, ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport, alternatingIndex() (+10 more)

### Community 210 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (18): project, [projectId, jobId, ...extra], file, project, root, projectData(), StoreDatabase, controllerEffects() (+10 more)

### Community 211 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 212 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 213 - "spawn-command.ts"
Cohesion: 0.09
Nodes (32): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+24 more)

### Community 214 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 215 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 216 - "workKey"
Cohesion: 0.13
Nodes (25): observePrerequisites(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+17 more)

### Community 218 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 221 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 222 - "backlog-promotion.ts"
Cohesion: 0.09
Nodes (38): refreshBacklogPromotionOutbox(), BacklogPromotionAction, backlogPromotionActionFields(), WriterReads, BACKLOG_PROMOTION, markObservedPromotions(), markTriageReadyObservations(), matchingPromotion() (+30 more)

### Community 223 - "remove-candidate.ts"
Cohesion: 0.22
Nodes (19): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+11 more)

### Community 224 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 228 - "metadata-park-words.ts"
Cohesion: 0.14
Nodes (21): plainWords(), tidy(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+13 more)

### Community 232 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 233 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 239 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 240 - "missed-board-history.ts"
Cohesion: 0.39
Nodes (6): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Event, previousBoardStatus()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `supersedingDelivery`, `accept-stage-result.ts`, `board-preflight.ts`, `.activeClaims`, `decide-review.ts`, `retire-backlogged.ts`, `Ticket`, `resume-arrivals.ts`, `run-retrospective.ts`, `it-request.ts`, `OfficeSnapshot`, `project-bindings.ts`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `sanitize`, `identity-runtime.ts`, `park-writes.ts`, `features/commands.ts`, `linked-pickup.ts`, `worker-runtime.ts`, `Execute`, `github/issue-publication.ts`, `source-review-evidence.ts`, `incidents/routes.ts`, `.save`, `trial-comment.ts`, `review-dependencies.ts`, `assignment-poll.ts`, `conversations/conversations.ts`, `qa/assignment.ts`, `activeEffectId`, `process.ts`, `route-activation.ts`, `retrospective-subject.ts`, `holdReason`, `index.ts`, `knowledge/routes.ts`, `trial-pr-edit.ts`, `restart-writer.ts`, `deploy.ts`, `observe-github-merges.ts`, `cms-handoff/capture.ts`, `stopped-record.ts`, `config.ts`, `blocker-followups.ts`, `GitHubOperations`, `github-delivery.ts`, `accessibility-sources.ts`, `scheduled-captures.ts`, `incidents.ts`, `expired-refusal.ts`, `ticket-evidence.ts`, `cms-handoff/ledger.ts`, `it-specialist.ts`, `covered-alert/observe.ts`, `pr-observation-graphql.ts`, `admit-repair-waits.ts`, `command`, `marker-correction.ts`, `reconcileGitHubWrite`, `daily-cto.ts`, `write-boundary.ts`, `run.ts`, `ITFollowUps.tsx`, `observed.ts`, `read-only-stop.ts`, `MaintenanceRun`, `source-review-boundary.ts`, `provider-observation.ts`, `agents.ts`, `promotion-pr.ts`, `admit-improvement.ts`, `readRepo`, `offices.ts`, `state-parts.ts`, `close-office-improvement.ts`, `engine.ts`, `hours-history.ts`, `return-to-pickup.ts`, `board-recovery-draft.ts`, `team-conversation-pump.ts`, `weekly-rollup.ts`, `session-bridge.ts`, `writer-admission.ts`, `indeterminate`, `admit.ts`, `scheduler.ts`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`, `Execute`, `interrupted-work-recovery.ts`, `TicketJob`, `ref_node_crypto`, `jira-time.ts`, `track-alerts.ts`, `run-accounting.ts`, `digest`, `push-credentials.ts`, `resume-control.ts`, `coordination.ts`, `time-scope.ts`, `publish-pr.ts`, `ProjectProgress`, `.transaction`, `github-readiness.ts`, `request.ts`, `control-store.ts`, `proof-comment.ts`, `work.ts`, `shared.ts`, `Offices`, `notifications.ts`, `EffectIntent`, `assignment-prompt.ts`, `project-graphql.ts`, `http/commands.ts`, `ref_zod`, `lesson-issue-ready.ts`, `intake-owner.ts`, `validate-stage.ts`, `tracking-issue.ts`, `GitHubDelivery`, `original-git.ts`, `original-evidence.ts`, `maintenance/maintenance.ts`, `action-facts.ts`, `record-push.ts`, `judge-resumes.ts`, `owned-artifact.ts`, `controller-runtime.ts`, `workKey`, `backlog-promotion.ts`, `remove-candidate.ts`, `SessionBridge`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `accept-stage-result.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0364963503649635 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `accept-stage-result.ts`, `board-preflight.ts`, `interrupted-work-recovery.ts`, `decide-review.ts`, `retire-backlogged.ts`, `track-alerts.ts`, `resume-arrivals.ts`, `InspectorContent.tsx`, `run-retrospective.ts`, `digest`, `OfficeSnapshot`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `sanitize`, `coordination.ts`, `park-writes.ts`, `linked-pickup.ts`, `publish-pr.ts`, `Execute`, `ProjectProgress`, `worker-runtime.ts`, `github-readiness.ts`, `request.ts`, `App.tsx`, `recovery-read-scope.ts`, `proof-comment.ts`, `work.ts`, `shared.ts`, `assignment-poll.ts`, `stage-instructions.ts`, `qa/assignment.ts`, `activeEffectId`, `retrospective-subject.ts`, `project-graphql.ts`, `holdReason`, `restart-writer.ts`, `observe-github-merges.ts`, `validate-stage.ts`, `tracking-issue.ts`, `config.ts`, `GitHubDelivery`, `github-delivery.ts`, `original-git.ts`, `scheduled-captures.ts`, `incidents.ts`, `expired-refusal.ts`, `quota/effects.ts`, `original-evidence.ts`, `Store`, `covered-alert/observe.ts`, `action-facts.ts`, `record-push.ts`, `officeTime`, `marker-correction.ts`, `owned-artifact.ts`, `scan.ts`, `MaintenanceRun`, `workKey`, `backlog-promotion.ts`, `remove-candidate.ts`, `readRepo`, `return-to-pickup.ts`, `board-recovery-draft.ts`, `team-conversation-pump.ts`, `missed-board-history.ts`, `writer-admission.ts`, `scheduler.ts`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`, `operator-restart.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `board-preflight.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09813664596273292 - nodes in this community are weakly interconnected._
- **Why does `OfficeSnapshot` connect `shared.ts` to `supersedingDelivery`, `interrupted-work-recovery.ts`, `decide-review.ts`, `InspectorContent.tsx`, `service-health.ts`, `resume-arrivals.ts`, `run-retrospective.ts`, `it-request.ts`, `OfficeSnapshot`, `project-bindings.ts`, `ticket-stage-runner.ts`, `coordination.ts`, `exercise.cjs`, `index.tsx`, `source-review-evidence.ts`, `incidents/routes.ts`, `App.tsx`, `review-dependencies.ts`, `assignment-poll.ts`, `work.ts`, `conversations/conversations.ts`, `DrawerTopic.tsx`, `index.ts`, `ref_zod`, `stopped-record.ts`, `config.ts`, `blocker-followups.ts`, `GitHubDelivery`, `accessibility-sources.ts`, `incidents.ts`, `cms-handoff/ledger.ts`, `it-specialist.ts`, `Store`, `covered-alert/observe.ts`, `action-facts.ts`, `officeTime`, `PeoplePanel.tsx`, `judge-resumes.ts`, `useOfficePreferences.ts`, `ITFollowUps.tsx`, `MaintenanceRun`, `TelemetryPanel.tsx`, `backlog-promotion.ts`, `admit-improvement.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `.activeClaims` be split into smaller, more focused modules?**
  _Cohesion score 0.08182349503214495 - nodes in this community are weakly interconnected._
- **Should `decide-review.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04865375531412376 - nodes in this community are weakly interconnected._