# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1759 files · ~780,027 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9605 nodes · 44086 edges · 208 communities (199 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1360 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f52920e0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- config.ts
- worker-runtime.ts
- digest
- board-preflight.ts
- repair-selection.ts
- HistoryRefusal
- qa/assignment.ts
- incidents/routes.ts
- OfficeSnapshot
- run-retrospective.ts
- holdReason
- MapView.tsx
- office-time.ts
- intent.ts
- technical-review/candidate.ts
- provider-observation.ts
- App.tsx
- constellation-runtime.ts
- resume-arrivals.ts
- tracking-issue.ts
- investigations/ledger.ts
- judge-resumes.ts
- stopped-record.ts
- assignments.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- dependencies.ts
- authorize.ts
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- GitHubDelivery
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- process.ts
- source-review-evidence.ts
- Outbox.tsx
- pr-observation-graphql.ts
- restore-artifacts.ts
- ticket-stage-runner.ts
- features.ts
- cms-handoff/ledger.ts
- deploy-command.ts
- ref_zod
- run.ts
- telemetry.ts
- EffectIntent
- assignment-poll.ts
- coordination.ts
- command.ts
- vendor-readback-action.ts
- covered-alert/observe.ts
- jira-stage.ts
- metered-runner.ts
- shared.ts
- local-history.ts
- project-graphql.ts
- deploy-plan.ts
- follow-production.ts
- activeEffectId
- scheduled-captures.ts
- record-trigger.ts
- .getEffect
- writer-admission.ts
- record-trigger.ts
- retrospective-subject.ts
- officeTime
- resume-after-sign-in.ts
- maintenance/maintenance.ts
- JiraIssuePublisher
- projects.ts
- readiness/failed-check-diagnosis.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- Conversation.tsx
- brain-maintenance.ts
- backup-stores.ts
- automation-merge.ts
- release-marker-stop.ts
- jiraBinding
- controller-runtime.ts
- run-accounting.ts
- it-specialist.ts
- daily-cto.ts
- scheduler.ts
- index.tsx
- classify-marked-commits.ts
- .save
- wiki-graph.cjs
- rate-limit-samples.ts
- repair-freeze.ts
- merge-wiki-sync.cjs
- marker-adoption.ts
- audit.ts
- QuestionStepper.tsx
- observe-github-merges.ts
- installation-token.ts
- handsOff
- interrupted-work-recovery.ts
- security.ts
- engine.ts
- readOwnedSessionArtifact
- backup-stores.ts
- audit-plan-candidates.cjs
- Engine
- Execute
- session-bridge.ts
- control-store.ts
- routing.cjs
- offices.ts
- learning-events.ts
- work.ts
- on-merge-sync.cjs
- source-review-boundary.ts
- lesson-selection.ts
- original-git.ts
- common.cjs
- .emit
- bot-redo/ledger.ts
- pilot-delivery.ts
- failed-check-execution.ts
- timed-statements.ts
- queue-repairs.ts
- cost-ledger.ts
- poll-timings.ts
- transport.ts
- session-bridge.ts
- harness-baseline.ts
- write-boundary.ts
- replay.ts
- sanitize
- Store
- redactEvidence
- currentAssignment
- project-bindings.ts
- request.ts
- pre-push-boundary.ts
- session-context-file.ts
- launch-profile.ts
- source-scan-archive.ts
- record-quota-writer-settings.ts
- session-scope.ts
- sealed-source-capture.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- release-marker-policy.ts
- telemetry/report.ts
- outbox.ts
- pr-conversation-comment.ts
- workflow-log/capture.ts
- compare-handoffs.ts
- codex-rollout.ts
- excerpts.ts
- delivery-subject.ts
- ref_node_child_process
- MaintenanceRun
- retired-completion.ts
- incident-command.ts
- RecoveryReadEvidence
- write-credential-scope.ts
- claude-session-inventory.ts
- CommittedBrain
- serve-graph.cjs
- provider-evidence.ts
- reconcile-merges.cjs
- ServiceHealthPanel.tsx
- refresh-issue-state.cjs
- DeploymentFence
- quota-writer-attribution.ts
- pnpm-age-violation.ts
- run-usage.ts
- spawn-command.ts
- ref_node_path
- owned-artifact.ts
- accept-stage-result.ts
- wait-idle.ts
- original-evidence.ts
- knowledge.ts
- accountedWrite
- recovery-read-report.ts
- validate_pr_body.cjs
- extract-worker.mjs
- restoreInPlace
- metadata-park-words.ts
- marker-correction.ts
- ticket-evidence.ts
- .transaction
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- it-report.ts
- source-comparison-packet.ts
- LiveSession
- session-snapshot-cleanup.ts
- ref_node_url
- agents.ts
- ref_node_crypto

## God Nodes (most connected - your core abstractions)
1. `Store` - 671 edges
2. `TicketJob` - 403 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 190 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 150 edges
9. `StageResult` - 145 edges
10. `workKey()` - 137 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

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

## Communities (208 total, 9 thin omitted)

### Community 0 - "config.ts"
Cohesion: 0.13
Nodes (33): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), FreshDiscoverySchema, FreshPlanSchema, readEvidence(), automaticIntakeWait() (+25 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (55): candidateWorkspaceEnvironment(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), assignmentSubject(), assertBriefingScope() (+47 more)

### Community 2 - "digest"
Cohesion: 0.04
Nodes (136): retryRead(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+128 more)

### Community 3 - "board-preflight.ts"
Cohesion: 0.07
Nodes (77): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+69 more)

### Community 4 - "repair-selection.ts"
Cohesion: 0.07
Nodes (40): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), effort (+32 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.10
Nodes (42): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryLimits, historyLimits, HistoryRefusal, MiB (+34 more)

### Community 6 - "qa/assignment.ts"
Cohesion: 0.11
Nodes (28): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+20 more)

### Community 7 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (106): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+98 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (87): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+79 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.10
Nodes (41): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+33 more)

### Community 10 - "holdReason"
Cohesion: 0.05
Nodes (85): unsettledFor(), retireBotClosedPRs(), assertRefusalInputs(), candidateMatches(), Refusal, resumeProviderReviews(), APPROACH_GUIDANCE, unresolvedVerification() (+77 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.06
Nodes (61): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline() (+53 more)

### Community 12 - "office-time.ts"
Cohesion: 0.12
Nodes (22): clockOptions, day, Instant, milliseconds, minutes, officeDate(), seconds, evidenceText() (+14 more)

### Community 13 - "intent.ts"
Cohesion: 0.13
Nodes (25): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+17 more)

### Community 14 - "technical-review/candidate.ts"
Cohesion: 0.08
Nodes (66): retiredStageClaim(), assertRecoveredImplementationApproach(), verifyQuotaWriterReview(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, reviewEvidenceProblem() (+58 more)

### Community 15 - "provider-observation.ts"
Cohesion: 0.12
Nodes (26): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+18 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (64): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+56 more)

### Community 17 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (36): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+28 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (65): DeliveryAuthorityInput, canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+57 more)

### Community 19 - "tracking-issue.ts"
Cohesion: 0.10
Nodes (40): readBackOrThrow(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), ensureTrackingIssue(), findTrackingIssue() (+32 more)

### Community 20 - "investigations/ledger.ts"
Cohesion: 0.12
Nodes (27): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), concernsInvestigation(), investigationFollowUpRequest() (+19 more)

### Community 21 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (42): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+34 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.10
Nodes (49): decidedFor(), boundedEvidence(), StopFacts, fingerprint(), normalizeCause(), IncidentCollector, improvements(), itInvestigations() (+41 more)

### Community 23 - "assignments.ts"
Cohesion: 0.10
Nodes (25): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, GraphNode (+17 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.05
Nodes (91): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+83 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (78): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, activeMetadataPark(), finishMetadataPark(), startMetadataParkReadBack() (+70 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (39): TelemetryReport, displayAgentTask(), LiveAgentTask(), Props, RunningTask(), text(), Agent, AzureBuild (+31 more)

### Community 27 - "dependencies.ts"
Cohesion: 0.12
Nodes (28): deliveryRetryDecisions(), WriterEvidence, coveredAuthority(), compatible(), dependencyEligibility(), DependencyStores, issueKey(), PrerequisiteSchema (+20 more)

### Community 28 - "authorize.ts"
Cohesion: 0.08
Nodes (49): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+41 more)

### Community 29 - "service-health.ts"
Cohesion: 0.10
Nodes (26): githubAuthError(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers (+18 more)

### Community 30 - "index.ts"
Cohesion: 0.05
Nodes (63): Link, linkFeature(), featureRoute(), close(), config, itSpecialist, loadedRevision, offices (+55 more)

### Community 31 - "deploy.ts"
Cohesion: 0.08
Nodes (58): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+50 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (56): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+48 more)

### Community 33 - "GitHubDelivery"
Cohesion: 0.03
Nodes (125): notOwned(), recordJobApproach(), observePrerequisites(), GitHubDelivery, mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue() (+117 more)

### Community 34 - "incidents.ts"
Cohesion: 0.10
Nodes (38): ObservedIncident, ObservedSubject, digest(), incidentId(), details(), planSync(), Provenance, retainedSubjectKeys() (+30 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (49): settledSlackReadback(), slackRequestSettled(), deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+41 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (54): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+46 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "process.ts"
Cohesion: 0.06
Nodes (50): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), externalPlanGap(), verifyFeatureEnhance() (+42 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (58): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, issueLines(), issueSource(), matchesScannerObservation(), readBinding() (+50 more)

### Community 40 - "Outbox.tsx"
Cohesion: 0.09
Nodes (30): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+22 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (53): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), ObservedPR (+45 more)

### Community 42 - "restore-artifacts.ts"
Cohesion: 0.08
Nodes (61): originalWriter(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+53 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (87): nextAttemptAt(), afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+79 more)

### Community 44 - "features.ts"
Cohesion: 0.12
Nodes (22): FeaturePlanningBindings, normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+14 more)

### Community 45 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (35): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+27 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.10
Nodes (48): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+40 more)

### Community 47 - "ref_zod"
Cohesion: 0.09
Nodes (36): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+28 more)

### Community 48 - "run.ts"
Cohesion: 0.11
Nodes (29): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+21 more)

### Community 49 - "telemetry.ts"
Cohesion: 0.11
Nodes (24): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+16 more)

### Community 50 - "EffectIntent"
Cohesion: 0.05
Nodes (55): FeaturePublisher, PublicationReceipt, publishFeature(), changeDigest(), GitHubIssuePublisher, number(), same(), closingPull() (+47 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (57): queueMergeNotice(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), openDependabotPulls() (+49 more)

### Community 52 - "coordination.ts"
Cohesion: 0.06
Nodes (46): Admission, automaticPickupStatus(), dashboardBlock(), savePickup(), admitQueuedReview(), reviewAdmission(), dependencyCompletionKey(), needsPromotionSuccessor() (+38 more)

### Community 53 - "command.ts"
Cohesion: 0.08
Nodes (41): checkIncidents(), incident, ledger, ObservedIncident, Owners, subject, checkpoint(), remember() (+33 more)

### Community 54 - "vendor-readback-action.ts"
Cohesion: 0.14
Nodes (24): vendorRetrospective(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun(), NEXT_RUN_DUE_MS, night() (+16 more)

### Community 55 - "covered-alert/observe.ts"
Cohesion: 0.10
Nodes (50): coveredEffects(), matchesCoveredCloseIntent(), trackingIdentity(), coveredIssueReadback(), closure(), comment(), AlertContext, observeCoveredAlert() (+42 more)

### Community 56 - "jira-stage.ts"
Cohesion: 0.06
Nodes (63): waitingStep(), movedHeadNote(), jiraReadbackPrompt(), plainResume(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor() (+55 more)

### Community 57 - "metered-runner.ts"
Cohesion: 0.11
Nodes (34): boardReadFailure(), failed(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), currentGitHubOperation() (+26 more)

### Community 58 - "shared.ts"
Cohesion: 0.04
Nodes (125): BasePreflightBoardRetry, pendingQuotaWriter(), writerRestartInstruction(), OPEN_FINDINGS_STOP, adoptedQuotaWriter(), incompleteDeliveryWriters(), requireDeliveryAuthority(), assertDeliveryMayMutate() (+117 more)

### Community 59 - "local-history.ts"
Cohesion: 0.12
Nodes (22): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+14 more)

### Community 60 - "project-graphql.ts"
Cohesion: 0.08
Nodes (69): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+61 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (40): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), readActiveRelease(), BUILD_ENV, buildRelease() (+32 more)

### Community 62 - "follow-production.ts"
Cohesion: 0.19
Nodes (18): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+10 more)

### Community 63 - "activeEffectId"
Cohesion: 0.08
Nodes (55): unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, pendingCoveredBinding() (+47 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.17
Nodes (39): createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+31 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.12
Nodes (32): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+24 more)

### Community 66 - ".getEffect"
Cohesion: 0.06
Nodes (62): quotaEffects(), readQuotaEffects(), originalBoardWrite(), settleOriginalBoard(), subjectEffects(), defaultPickupStatus(), settleReceiptlessPromotion(), Assignment (+54 more)

### Community 67 - "writer-admission.ts"
Cohesion: 0.16
Nodes (30): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+22 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.11
Nodes (38): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), LEARNING_BASELINES, maintainLearning(), configureKnowledge(), clip() (+30 more)

### Community 69 - "retrospective-subject.ts"
Cohesion: 0.13
Nodes (19): deliveryMetrics(), median(), ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts(), maintenanceSubject() (+11 more)

### Community 70 - "officeTime"
Cohesion: 0.07
Nodes (104): officeTime(), FeatureList(), ServiceHealthPanel(), followUp(), labels, ServiceHealthRow(), BlockerFollowups(), DrawerRow() (+96 more)

### Community 71 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.11
Nodes (21): captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+13 more)

### Community 73 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (5): contentSchema(), JiraIssuePublisher, descriptionPreimage(), plain(), publicationDescription()

### Community 74 - "projects.ts"
Cohesion: 0.05
Nodes (73): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), ownAzureCheck() (+65 more)

### Community 75 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.17
Nodes (23): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), safeName(), selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+15 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.21
Nodes (22): quotaLinkedPR(), openPullInventory(), gitHubSourcePinned(), RecoveryReadTraversal, RecoveryReadPurpose, beginRecoveryReadList(), beginRecoveryReadVisit(), current() (+14 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.06
Nodes (75): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+67 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.04
Nodes (102): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), attempted(), attemptState() (+94 more)

### Community 79 - "Conversation.tsx"
Cohesion: 0.09
Nodes (39): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, ChatMarkdown, MessageText(), slackMessageStatus() (+31 more)

### Community 80 - "brain-maintenance.ts"
Cohesion: 0.09
Nodes (25): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+17 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "automation-merge.ts"
Cohesion: 0.20
Nodes (19): MISSING_NATIVE_LINK, retirable(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge() (+11 more)

### Community 83 - "release-marker-stop.ts"
Cohesion: 0.12
Nodes (30): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), recordReturn() (+22 more)

### Community 84 - "jiraBinding"
Cohesion: 0.19
Nodes (18): enumerateIntakeList(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows(), MISSING_INTAKE, reconcileMailbox() (+10 more)

### Community 85 - "controller-runtime.ts"
Cohesion: 0.11
Nodes (13): [cmd,...rawArgs], AppTrialCommandIO, StoreDatabase, alive(), ControllerMachine, option(), realMachine(), runController() (+5 more)

### Community 86 - "run-accounting.ts"
Cohesion: 0.16
Nodes (21): BoundedRead, backfillClaudeCost(), CompletionReader, codexHome(), HELPER_STDOUT_MAX_BYTES, helperAccounting(), claudeAccounting(), codexAccounting() (+13 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.13
Nodes (21): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+13 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.05
Nodes (58): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), harperFolder() (+50 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.11
Nodes (20): effectiveCause(), BLOCKED_CAUSES, blockedCauses(), NONE, Clock, systemClock, OfficeCapacity, projectReadiness() (+12 more)

### Community 90 - "index.tsx"
Cohesion: 0.05
Nodes (107): lessonDecisionState(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors (+99 more)

### Community 91 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (32): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+24 more)

### Community 92 - ".save"
Cohesion: 0.09
Nodes (60): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+52 more)

### Community 93 - "wiki-graph.cjs"
Cohesion: 0.26
Nodes (15): connections(), fs, main(), path, remoteSlug(), slash(), collect(), add() (+7 more)

### Community 94 - "rate-limit-samples.ts"
Cohesion: 0.07
Nodes (24): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential (+16 more)

### Community 95 - "repair-freeze.ts"
Cohesion: 0.08
Nodes (54): currentOutbox(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+46 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "marker-adoption.ts"
Cohesion: 0.19
Nodes (18): readQuotaCandidate(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+10 more)

### Community 98 - "audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 99 - "QuestionStepper.tsx"
Cohesion: 0.19
Nodes (18): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+10 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "installation-token.ts"
Cohesion: 0.13
Nodes (18): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+10 more)

### Community 102 - "handsOff"
Cohesion: 0.08
Nodes (73): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), deliveryIntakeBlocker(), handsOff(), admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+65 more)

### Community 103 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 104 - "security.ts"
Cohesion: 0.04
Nodes (86): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+78 more)

### Community 105 - "engine.ts"
Cohesion: 0.07
Nodes (41): disqualifiedPlacements, initialBacklogStatus(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project (+33 more)

### Community 106 - "readOwnedSessionArtifact"
Cohesion: 0.22
Nodes (12): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), clip(), MISSED_QUERY_LIMIT, missedQueries(), MissedQuery (+4 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 110 - "Execute"
Cohesion: 0.25
Nodes (5): boundedOutput(), HistoryBudget, ClassifyInput, moveBranch(), Execute

### Community 111 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "control-store.ts"
Cohesion: 0.10
Nodes (18): redactedText(), checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, LARGE_KEY_CHARS, plain() (+10 more)

### Community 113 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 114 - "offices.ts"
Cohesion: 0.04
Nodes (34): project, [projectId, jobId, ...extra], [id, job, ...extra], project, reconcileConversation(), writerOutbox(), QuestionNotifications, LANES (+26 more)

### Community 115 - "learning-events.ts"
Cohesion: 0.13
Nodes (25): digest(), LessonBrainAudit, LessonBrainOverlap, LessonSelection, recordAcceptedKnowledge(), sameSubject(), knowledgeCitation(), lessonCitation() (+17 more)

### Community 116 - "work.ts"
Cohesion: 0.12
Nodes (19): stoppedDeliveryTitle(), REPLACED, stopCause(), ProjectReadiness, AssignmentResult, BlockedCause, CompletionCondition, CountedCause (+11 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (36): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+28 more)

### Community 118 - "source-review-boundary.ts"
Cohesion: 0.19
Nodes (18): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity (+10 more)

### Community 119 - "lesson-selection.ts"
Cohesion: 0.12
Nodes (39): officeKnowledgeSnapshot(), lessonForProject(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), lessonText() (+31 more)

### Community 120 - "original-git.ts"
Cohesion: 0.21
Nodes (24): Classification, fetchMissingTips(), hasCommit(), isSha(), Options, originalGit(), shallowBoundaries(), unreadable() (+16 more)

### Community 121 - "common.cjs"
Cohesion: 0.10
Nodes (40): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+32 more)

### Community 122 - ".emit"
Cohesion: 0.04
Nodes (69): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+61 more)

### Community 123 - "bot-redo/ledger.ts"
Cohesion: 0.38
Nodes (11): assertAutomationEffects(), belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf() (+3 more)

### Community 124 - "pilot-delivery.ts"
Cohesion: 0.13
Nodes (38): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled(), featureGate() (+30 more)

### Community 125 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 126 - "timed-statements.ts"
Cohesion: 0.32
Nodes (11): NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed(), timedRun() (+3 more)

### Community 127 - "queue-repairs.ts"
Cohesion: 0.05
Nodes (72): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+64 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (28): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit (+20 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "transport.ts"
Cohesion: 0.23
Nodes (9): Original, originalCacheObservation(), attemptTimestamp(), ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, workflowAuditTransport() (+1 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 133 - "write-boundary.ts"
Cohesion: 0.05
Nodes (76): mergeEffects(), officeMerge(), effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only() (+68 more)

### Community 134 - "replay.ts"
Cohesion: 0.14
Nodes (20): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+12 more)

### Community 135 - "sanitize"
Cohesion: 0.05
Nodes (77): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+69 more)

### Community 136 - "Store"
Cohesion: 0.06
Nodes (57): ConversationRetry, initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack() (+49 more)

### Community 137 - "redactEvidence"
Cohesion: 0.12
Nodes (22): attributedRecords(), foldsItsRun(), groupCandidates(), mailboxFreeze(), frozenKey(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN (+14 more)

### Community 138 - "currentAssignment"
Cohesion: 0.07
Nodes (50): readBoundResult(), inspect(), assessDeliveryAuthority(), assessDeliveryEligibility(), deliveryHumanHeld(), gateRegisteredDelivery(), resolveDeliveryWork(), accountQuotaWait() (+42 more)

### Community 139 - "project-bindings.ts"
Cohesion: 0.09
Nodes (40): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+32 more)

### Community 140 - "request.ts"
Cohesion: 0.15
Nodes (32): RedoPayload, retirePreparation(), checkboxArgs(), checkedBox(), renovateControl(), readBackRedo(), awaitOutcome(), BOT_LOGIN (+24 more)

### Community 141 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "launch-profile.ts"
Cohesion: 0.40
Nodes (6): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 144 - "source-scan-archive.ts"
Cohesion: 0.12
Nodes (15): CaptureRecipient, maximumSealedCapture, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, assertCurrentSourceAcceptance(), prepareSourceEvidence() (+7 more)

### Community 145 - "record-quota-writer-settings.ts"
Cohesion: 0.21
Nodes (6): comparable(), EvidenceOutcome, recordRunEvidence(), QuotaAttribution, recordQuotaWriterSettings(), RunAccounting

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "sealed-source-capture.ts"
Cohesion: 0.31
Nodes (9): captureRecipient(), cmsCaptureRecipient(), openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed (+1 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 150 - "plans.cjs"
Cohesion: 0.13
Nodes (26): fs, main(), parse(), path, repoRoot(), walk(), association(), auditedDigests() (+18 more)

### Community 151 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 153 - "outbox.ts"
Cohesion: 0.11
Nodes (27): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, projectOutbox() (+19 more)

### Community 154 - "pr-conversation-comment.ts"
Cohesion: 0.31
Nodes (9): REBASE, rebaseArgs(), rebaseComment(), Execute, prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment() (+1 more)

### Community 155 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (27): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+19 more)

### Community 156 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 157 - "codex-rollout.ts"
Cohesion: 0.33
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 158 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 159 - "delivery-subject.ts"
Cohesion: 0.33
Nodes (5): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation()

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (30): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+22 more)

### Community 161 - "MaintenanceRun"
Cohesion: 0.09
Nodes (42): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+34 more)

### Community 162 - "retired-completion.ts"
Cohesion: 0.12
Nodes (18): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion, digest (+10 more)

### Community 163 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 165 - "write-credential-scope.ts"
Cohesion: 0.25
Nodes (13): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+5 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (20): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+12 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "ServiceHealthPanel.tsx"
Cohesion: 0.18
Nodes (18): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), blockedSummary(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy() (+10 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.22
Nodes (13): atomicWrite(), advanceFence(), key(), { execFileSync }, fs, issueRefs(), main(), markClosed() (+5 more)

### Community 173 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 174 - "quota-writer-attribution.ts"
Cohesion: 0.27
Nodes (13): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+5 more)

### Community 175 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 176 - "run-usage.ts"
Cohesion: 0.38
Nodes (5): CodexRollout, claudeCrashZero(), claudeUsage(), count(), RunUsage

### Community 177 - "spawn-command.ts"
Cohesion: 0.09
Nodes (32): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), At (+24 more)

### Community 178 - "ref_node_path"
Cohesion: 0.03
Nodes (205): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), assessOriginal() (+197 more)

### Community 179 - "owned-artifact.ts"
Cohesion: 0.18
Nodes (18): BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), contractCli(), Category (+10 more)

### Community 180 - "accept-stage-result.ts"
Cohesion: 0.08
Nodes (51): currentBoundWorker(), readBoundRecovery(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+43 more)

### Community 181 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 182 - "original-evidence.ts"
Cohesion: 0.22
Nodes (12): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+4 more)

### Community 183 - "knowledge.ts"
Cohesion: 0.07
Nodes (42): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, mergeEvidence() (+34 more)

### Community 184 - "accountedWrite"
Cohesion: 1.00
Nodes (3): accountedWrite(), publishedHead(), sha()

### Community 186 - "recovery-read-report.ts"
Cohesion: 0.11
Nodes (26): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+18 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 197 - "metadata-park-words.ts"
Cohesion: 0.16
Nodes (17): plainWords(), tidy(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+9 more)

### Community 198 - "marker-correction.ts"
Cohesion: 0.12
Nodes (36): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+28 more)

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (33): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+25 more)

### Community 201 - ".transaction"
Cohesion: 0.10
Nodes (18): helperTelemetry(), helperInstallation(), observeHelperGroups(), stopHelperGroups(), FeatureReviewRunner, importReview(), stopReview(), FeatureWorkflow (+10 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 211 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 212 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 215 - "ref_node_url"
Cohesion: 0.12
Nodes (15): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+7 more)

### Community 217 - "agents.ts"
Cohesion: 0.04
Nodes (73): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+65 more)

### Community 219 - "ref_node_crypto"
Cohesion: 0.16
Nodes (23): packedConsumerPnpmRepair(), sha256(), commandFeature(), featureById(), reviewQuestions(), assertEnrollable(), GitHubFeaturePublisher, confirmBrief() (+15 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `config.ts`, `worker-runtime.ts`, `digest`, `board-preflight.ts`, `HistoryRefusal`, `incidents/routes.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `holdReason`, `intent.ts`, `technical-review/candidate.ts`, `provider-observation.ts`, `resume-arrivals.ts`, `tracking-issue.ts`, `investigations/ledger.ts`, `judge-resumes.ts`, `assignments.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `dependencies.ts`, `authorize.ts`, `index.ts`, `deploy.ts`, `GitHubDelivery`, `scheduled-work.ts`, `blocker-followups.ts`, `process.ts`, `source-review-evidence.ts`, `pr-observation-graphql.ts`, `restore-artifacts.ts`, `ticket-stage-runner.ts`, `features.ts`, `cms-handoff/ledger.ts`, `ref_zod`, `run.ts`, `EffectIntent`, `assignment-poll.ts`, `coordination.ts`, `command.ts`, `vendor-readback-action.ts`, `covered-alert/observe.ts`, `jira-stage.ts`, `shared.ts`, `project-graphql.ts`, `follow-production.ts`, `activeEffectId`, `scheduled-captures.ts`, `.getEffect`, `writer-admission.ts`, `record-trigger.ts`, `retrospective-subject.ts`, `resume-after-sign-in.ts`, `maintenance/maintenance.ts`, `JiraIssuePublisher`, `readiness/failed-check-diagnosis.ts`, `trial-comment.ts`, `jira-time.ts`, `brain-maintenance.ts`, `automation-merge.ts`, `release-marker-stop.ts`, `run-accounting.ts`, `it-specialist.ts`, `daily-cto.ts`, `scheduler.ts`, `classify-marked-commits.ts`, `.save`, `repair-freeze.ts`, `marker-adoption.ts`, `observe-github-merges.ts`, `handsOff`, `interrupted-work-recovery.ts`, `engine.ts`, `readOwnedSessionArtifact`, `Engine`, `Execute`, `session-bridge.ts`, `control-store.ts`, `offices.ts`, `learning-events.ts`, `source-review-boundary.ts`, `lesson-selection.ts`, `original-git.ts`, `.emit`, `bot-redo/ledger.ts`, `pilot-delivery.ts`, `queue-repairs.ts`, `cost-ledger.ts`, `session-bridge.ts`, `write-boundary.ts`, `sanitize`, `currentAssignment`, `project-bindings.ts`, `request.ts`, `record-quota-writer-settings.ts`, `outbox.ts`, `pr-conversation-comment.ts`, `delivery-subject.ts`, `MaintenanceRun`, `retired-completion.ts`, `write-credential-scope.ts`, `ServiceHealthPanel.tsx`, `ref_node_path`, `owned-artifact.ts`, `accept-stage-result.ts`, `original-evidence.ts`, `knowledge.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `.transaction`, `source-comparison-packet.ts`, `agents.ts`, `ref_node_crypto`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12950971322849214 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `config.ts`, `cost-ledger.ts`, `digest`, `board-preflight.ts`, `session-bridge.ts`, `write-boundary.ts`, `worker-runtime.ts`, `incidents/routes.ts`, `Store`, `holdReason`, `project-bindings.ts`, `currentAssignment`, `intent.ts`, `provider-observation.ts`, `source-scan-archive.ts`, `assignments.ts`, `delivery-retry.ts`, `pr-conversation-comment.ts`, `dependencies.ts`, `authorize.ts`, `service-health.ts`, `index.ts`, `deploy.ts`, `GitHubDelivery`, `retired-completion.ts`, `MaintenanceRun`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `cms-handoff/ledger.ts`, `deploy-command.ts`, `ref_zod`, `ref_node_path`, `EffectIntent`, `coordination.ts`, `command.ts`, `shared.ts`, `project-graphql.ts`, `deploy-plan.ts`, `.getEffect`, `ticket-evidence.ts`, `maintenance/maintenance.ts`, `.transaction`, `JiraIssuePublisher`, `jira-time.ts`, `brain-maintenance.ts`, `controller-runtime.ts`, `daily-cto.ts`, `agents.ts`, `scheduler.ts`, `ref_node_crypto`, `.save`, `rate-limit-samples.ts`, `repair-freeze.ts`, `engine.ts`, `Engine`, `session-bridge.ts`, `offices.ts`, `original-git.ts`, `.emit`, `queue-repairs.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0464424616792496 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `worker-runtime.ts`, `digest`, `board-preflight.ts`, `HistoryRefusal`, `write-boundary.ts`, `sanitize`, `Store`, `OfficeSnapshot`, `holdReason`, `currentAssignment`, `request.ts`, `technical-review/candidate.ts`, `resume-arrivals.ts`, `tracking-issue.ts`, `stopped-record.ts`, `delivery-retry.ts`, `outbox.ts`, `metadata-recheck-cards.ts`, `dependencies.ts`, `delivery-subject.ts`, `GitHubDelivery`, `scheduled-work.ts`, `ref_node_path`, `assignment-poll.ts`, `accept-stage-result.ts`, `EffectIntent`, `original-evidence.ts`, `covered-alert/observe.ts`, `coordination.ts`, `project-graphql.ts`, `activeEffectId`, `.getEffect`, `writer-admission.ts`, `record-trigger.ts`, `retrospective-subject.ts`, `marker-correction.ts`, `officeTime`, `readiness/failed-check-diagnosis.ts`, `recovery-read-scope.ts`, `trial-comment.ts`, `automation-merge.ts`, `release-marker-stop.ts`, `it-specialist.ts`, `scheduler.ts`, `repair-freeze.ts`, `marker-adoption.ts`, `observe-github-merges.ts`, `handsOff`, `interrupted-work-recovery.ts`, `readOwnedSessionArtifact`, `work.ts`, `original-git.ts`, `bot-redo/ledger.ts`, `pilot-delivery.ts`, `queue-repairs.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.04438243306092619 - nodes in this community are weakly interconnected._
- **Should `board-preflight.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0735779460298971 - nodes in this community are weakly interconnected._