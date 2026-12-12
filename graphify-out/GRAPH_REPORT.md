# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1745 files · ~773,049 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9502 nodes · 43755 edges · 208 communities (200 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1358 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `269d1604`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .transaction
- marker-adoption.ts
- digest
- project-graphql.ts
- SettingsPanel.tsx
- HistoryRefusal
- qa/assignment.ts
- incidents/routes.ts
- OfficeSnapshot
- run-retrospective.ts
- TicketJob
- Button
- officeTime
- intent.ts
- decide-review.ts
- provider-observation.ts
- App.tsx
- index.ts
- resume-arrivals.ts
- covered-alert/observe.ts
- worker-runtime.ts
- work.ts
- stopped-record.ts
- assignments.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- useLiveTiming.ts
- run-accounting.ts
- process.ts
- service-health.ts
- demand-facts.ts
- deploy.ts
- OfficeScene.tsx
- GitHubDelivery
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- metadata-park-words.ts
- source-review-evidence.ts
- github-check-selection.ts
- github.ts
- restore-artifacts.ts
- ticket-stage-runner.ts
- features.ts
- cms-handoff/ledger.ts
- deploy-command.ts
- cms-handoff/capture.ts
- investigations/ledger.ts
- telemetry.ts
- github/issue-publication.ts
- assignment-poll.ts
- coordination.ts
- command.ts
- projects.ts
- verify-retirement.ts
- jira-reads.ts
- metered-runner.ts
- ci-publication.ts
- time-scope.ts
- statusField
- deploy-plan.ts
- excerpts.ts
- shared.ts
- scheduled-captures.ts
- record-trigger.ts
- .getEffect
- writer-admission.ts
- record-trigger.ts
- weekly-rollup.ts
- index.tsx
- resume-after-sign-in.ts
- delivery-authority.ts
- local-history.ts
- ref_zod
- readiness/failed-check-diagnosis.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- classify-marked-commits.ts
- maintenance/maintenance.ts
- backup-stores.ts
- own-work.ts
- marker-correction.ts
- accessibility-sources.ts
- controller-runtime.ts
- link-draft-issue.ts
- it-specialist.ts
- daily-cto.ts
- scheduler.ts
- OfficeSnapshot
- indeterminate
- .save
- common.cjs
- knowledge.ts
- restart-writer.ts
- merge-wiki-sync.cjs
- security.ts
- app-config.ts
- GitHubOperations
- observe-github-merges.ts
- identity-runtime.ts
- linked-pickup.ts
- notifications.ts
- credential-spans.ts
- recover-it-handoff.ts
- brain-maintenance.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- pilot-delivery.ts
- redactEvidence
- session-bridge.ts
- state-parts.ts
- routing.cjs
- Offices
- learning-events.ts
- MaintenanceRun
- on-merge-sync.cjs
- source-review-boundary.ts
- lesson-selection.ts
- original-git.ts
- archive-plan.cjs
- .emit
- board-preflight.ts
- scheduled-features.ts
- proof-comment-qualification.ts
- time-ledger.ts
- json-layers.ts
- cost-ledger.ts
- poll-timings.ts
- write-boundary.ts
- session-bridge.ts
- harness-baseline.ts
- route-activation.ts
- Ticket
- sanitize
- effect.ts
- judge-resumes.ts
- continue-ownership-read.ts
- jiraBinding
- request.ts
- pre-push-boundary.ts
- session-context-file.ts
- transport.ts
- SourceScanArchive
- jira-attempts.ts
- session-scope.ts
- source-scan-archive.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- release-marker-policy.ts
- telemetry/report.ts
- outbox.ts
- supersedingDelivery
- inspect.ts
- bare-value.ts
- genuineGap
- resume-control.ts
- command-registry.ts
- ref_node_child_process
- pre-tool-vendor-readback.ts
- retired-completion.ts
- github-backlog.ts
- RecoveryReadEvidence
- push-credentials.ts
- claude-session-inventory.ts
- ownedPath
- repoRoot
- audit.ts
- reconcile-merges.cjs
- ITDeskBlockers.tsx
- refresh-issue-state.cjs
- DeploymentFence
- quota-writer-attribution.ts
- run-evidence.ts
- workflow-log/assignment.ts
- spawn-command.ts
- ref_node_path
- time-readback.ts
- currentAssignment
- JiraWorklogTransport
- owned-artifact.ts
- admit-improvement.ts
- validate_wiki_pr_body.cjs
- install-service.mjs
- LessonsPanel.tsx
- validate_pr_body.cjs
- connectWith
- postProofComment
- codex-rollout.ts
- unit-test-scope.mjs
- extract-worker.mjs
- seeded-office-lessons.ts
- restoreInPlace
- cost-totals.ts
- highestStableAtLeast
- ref_node_crypto
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- session-snapshot-cleanup.ts
- agents.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 668 edges
2. `TicketJob` - 403 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 190 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 150 edges
9. `StageResult` - 145 edges
10. `workKey()` - 135 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts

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

## Communities (208 total, 8 thin omitted)

### Community 0 - ".transaction"
Cohesion: 0.07
Nodes (64): reconcileConversation(), commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), automaticIntakeWait() (+56 more)

### Community 1 - "marker-adoption.ts"
Cohesion: 0.19
Nodes (18): readQuotaCandidate(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+10 more)

### Community 2 - "digest"
Cohesion: 0.04
Nodes (141): assertParkDecision(), assertParkLocal(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), recoverMetadataPark() (+133 more)

### Community 3 - "project-graphql.ts"
Cohesion: 0.07
Nodes (69): refreshBacklogPromotionOutbox(), basePreflightLane(), resumeBasePreflightBoard(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+61 more)

### Community 4 - "SettingsPanel.tsx"
Cohesion: 0.07
Nodes (54): releaseSoundEvents, themeColor, SaveFeedback(), TONE, GoalNoticeForm(), MergeCloseoutForm(), loadOfficeConfig(), OfficeConfigSection() (+46 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.09
Nodes (45): boundedOutput(), assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryBudget, HistoryLimits, historyLimits (+37 more)

### Community 6 - "qa/assignment.ts"
Cohesion: 0.13
Nodes (25): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+17 more)

### Community 7 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (58): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+50 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (97): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+89 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (58): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+50 more)

### Community 10 - "TicketJob"
Cohesion: 0.04
Nodes (154): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), writerRestartInstruction(), removeAdoptedClone(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds() (+146 more)

### Community 11 - "Button"
Cohesion: 0.04
Nodes (95): guidanceExcerpt(), KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+87 more)

### Community 12 - "officeTime"
Cohesion: 0.09
Nodes (70): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, labels (+62 more)

### Community 13 - "intent.ts"
Cohesion: 0.13
Nodes (22): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+14 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.06
Nodes (88): RefusalPickupParkFailure, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+80 more)

### Community 15 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): correlatedBuild(), followProduction(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 16 - "App.tsx"
Cohesion: 0.05
Nodes (64): BrainDrawer(), lessonsView(), App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants (+56 more)

### Community 17 - "index.ts"
Cohesion: 0.04
Nodes (78): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, runningRevision(), runningRevision(), IntakeView (+70 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (63): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+55 more)

### Community 19 - "covered-alert/observe.ts"
Cohesion: 0.05
Nodes (91): trackingIdentity(), coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), observeOriginal(), coveredSubjects(), fixedPrewriter() (+83 more)

### Community 20 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (69): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), assignmentSubject(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute (+61 more)

### Community 21 - "work.ts"
Cohesion: 0.05
Nodes (52): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+44 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.08
Nodes (52): boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), normalizeCause(), IncidentCollector, writerProcessFailure() (+44 more)

### Community 23 - "assignments.ts"
Cohesion: 0.08
Nodes (26): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+18 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (69): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+61 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (80): requireDeliveryAuthority(), assertDeliveryMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords() (+72 more)

### Community 26 - "useLiveTiming.ts"
Cohesion: 0.13
Nodes (22): labels, toolActivity(), workerActivity(), displayAgentTask(), githubStageLabels, LiveAgentTask(), Props, RunningTask() (+14 more)

### Community 27 - "run-accounting.ts"
Cohesion: 0.16
Nodes (20): BoundedRead, CompletionReader, codexHome(), HELPER_STDOUT_MAX_BYTES, helperAccounting(), claudeAccounting(), codexAccounting(), COMPLETION_MAX_BYTES (+12 more)

### Community 28 - "process.ts"
Cohesion: 0.06
Nodes (57): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+49 more)

### Community 29 - "service-health.ts"
Cohesion: 0.10
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+16 more)

### Community 30 - "demand-facts.ts"
Cohesion: 0.19
Nodes (16): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), clip() (+8 more)

### Community 31 - "deploy.ts"
Cohesion: 0.10
Nodes (49): ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, DeployFacts (+41 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (54): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+46 more)

### Community 33 - "GitHubDelivery"
Cohesion: 0.04
Nodes (112): GitHubDelivery, activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal (+104 more)

### Community 34 - "incidents.ts"
Cohesion: 0.07
Nodes (60): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), FailedMailCheck, lastFailedMailCheck() (+52 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (44): deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership(), metadataRequestResolved() (+36 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (62): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), currentOutbox(), vendorReadbackConversationHistory() (+54 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "metadata-park-words.ts"
Cohesion: 0.17
Nodes (18): plainWords(), tidy(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+10 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.09
Nodes (53): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+45 more)

### Community 40 - "github-check-selection.ts"
Cohesion: 0.05
Nodes (82): namedRepairIds(), idle(), intentState(), METADATA_PARKS_PER_OBSERVATION, observeMetadataParks(), sentState(), resumeProviderReviews(), mergedByOwner() (+74 more)

### Community 41 - "github.ts"
Cohesion: 0.08
Nodes (52): withGitHubOperation(), responseBody(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives() (+44 more)

### Community 42 - "restore-artifacts.ts"
Cohesion: 0.08
Nodes (53): originalWriter(), privateInventory(), systemClock, backupDependencies(), record(), RecoveryDependency, BackupEntry, BackupInput (+45 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (53): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+45 more)

### Community 44 - "features.ts"
Cohesion: 0.08
Nodes (42): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+34 more)

### Community 45 - "cms-handoff/ledger.ts"
Cohesion: 0.08
Nodes (40): cmsHandoffCommand(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant (+32 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.08
Nodes (57): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+49 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (57): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+49 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.08
Nodes (48): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence(), investigationEvidenceDigests() (+40 more)

### Community 49 - "telemetry.ts"
Cohesion: 0.10
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+19 more)

### Community 50 - "github/issue-publication.ts"
Cohesion: 0.06
Nodes (48): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign, Board (+40 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (38): confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), dashboardBindings, SettleInputs, settleStoppedReviews(), sharedPullInventory() (+30 more)

### Community 52 - "coordination.ts"
Cohesion: 0.09
Nodes (42): savePickup(), compatible(), dependencyCompletionKey(), dependencyEligibility(), issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites() (+34 more)

### Community 53 - "command.ts"
Cohesion: 0.09
Nodes (38): checkIncidents(), incident, ledger, ObservedIncident, Owners, subject, Checkpoint, checkpoint() (+30 more)

### Community 54 - "projects.ts"
Cohesion: 0.10
Nodes (23): project, [projectId, jobId, ...extra], [id, job, ...extra], project, LEGACY_JIRA_CONNECTION, file, project, root (+15 more)

### Community 55 - "verify-retirement.ts"
Cohesion: 0.29
Nodes (14): matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims(), originalWorkers(), fixedHandoffObservation() (+6 more)

### Community 56 - "jira-reads.ts"
Cohesion: 0.07
Nodes (48): PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, waitingStep(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql() (+40 more)

### Community 57 - "metered-runner.ts"
Cohesion: 0.04
Nodes (82): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+74 more)

### Community 58 - "ci-publication.ts"
Cohesion: 0.09
Nodes (35): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+27 more)

### Community 59 - "time-scope.ts"
Cohesion: 0.21
Nodes (20): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), ticketDayTotals(), captureTime() (+12 more)

### Community 60 - "statusField"
Cohesion: 0.14
Nodes (35): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+27 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (40): Body, DeploymentFenceState, fenceTokenDigest(), releaseIdentity(), readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+32 more)

### Community 62 - "excerpts.ts"
Cohesion: 0.52
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 63 - "shared.ts"
Cohesion: 0.04
Nodes (90): ConversationRetry, pendingQuotaWriter(), unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane() (+82 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (64): Admission, admit(), admissionBlocker(), intakeControls(), IntakeRequest, WAIT_STATUSES, automaticPickupStatus(), promotionWait() (+56 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.11
Nodes (38): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+30 more)

### Community 66 - ".getEffect"
Cohesion: 0.11
Nodes (30): rejectStalePromotions(), Write, pushUnread(), officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack() (+22 more)

### Community 67 - "writer-admission.ts"
Cohesion: 0.19
Nodes (27): admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop() (+19 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.11
Nodes (37): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), LEARNING_BASELINES, maintainLearning(), clip(), maintenanceBlockedId() (+29 more)

### Community 69 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (30): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+22 more)

### Community 70 - "index.tsx"
Cohesion: 0.04
Nodes (112): officeDate(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard() (+104 more)

### Community 71 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 72 - "delivery-authority.ts"
Cohesion: 0.15
Nodes (18): notOwned(), coveredAuthority(), AlertContext, coveringOwner(), deliveryAdmission(), adoptedQuotaWriter(), DeliveryAuthorityInput, deliveryHumanHeld() (+10 more)

### Community 73 - "local-history.ts"
Cohesion: 0.12
Nodes (22): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+14 more)

### Community 74 - "ref_zod"
Cohesion: 0.11
Nodes (34): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, azureSchema, deploymentSchema, jiraSchema (+26 more)

### Community 75 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.08
Nodes (50): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+42 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.09
Nodes (50): readQuotaEffects(), quotaLinkedPR(), originalBoardWrite(), settleOriginalBoard(), openPullInventory(), CallCounts, currentGitHubProject(), currentGitHubSource() (+42 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.11
Nodes (39): ProofComment, ActiveEntry, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork() (+31 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.15
Nodes (32): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+24 more)

### Community 79 - "classify-marked-commits.ts"
Cohesion: 0.17
Nodes (16): Classification, ClassifyInput, Inventory, WalkedCommit, Change, commitChanges(), Impact, Inventories (+8 more)

### Community 80 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (27): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+19 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "own-work.ts"
Cohesion: 0.09
Nodes (35): nextAttemptAt(), classifyStop(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopBlocker() (+27 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.08
Nodes (52): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+44 more)

### Community 84 - "accessibility-sources.ts"
Cohesion: 0.13
Nodes (30): initialBacklogStatus(), previouslyAssigned(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields (+22 more)

### Community 85 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (14): [cmd,...rawArgs], AppTrialCommandIO, StoreDatabase, controllerEffects(), alive(), ControllerMachine, option(), realMachine() (+6 more)

### Community 86 - "link-draft-issue.ts"
Cohesion: 0.13
Nodes (26): NOT_AT_TARGET, cardStatusFrom(), harnessStageResult(), receipt(), commentAuthor(), BoardRecoveryConflict, boardRecoveryDraft(), savedPublication() (+18 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.10
Nodes (31): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, followUpPicture(), recoveryHeld() (+23 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.05
Nodes (43): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+35 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.10
Nodes (16): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+8 more)

### Community 90 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (44): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+36 more)

### Community 91 - "indeterminate"
Cohesion: 0.13
Nodes (30): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), assertSingleRoot(), npmEnvironment() (+22 more)

### Community 92 - ".save"
Cohesion: 0.06
Nodes (81): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+73 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 94 - "knowledge.ts"
Cohesion: 0.09
Nodes (24): curateLesson(), Curation, CurationAction, mergeEvidence(), BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT (+16 more)

### Community 95 - "restart-writer.ts"
Cohesion: 0.10
Nodes (40): quotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+32 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "security.ts"
Cohesion: 0.13
Nodes (17): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+9 more)

### Community 98 - "app-config.ts"
Cohesion: 0.14
Nodes (22): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+14 more)

### Community 99 - "GitHubOperations"
Cohesion: 0.24
Nodes (7): GitHubOperations, writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 101 - "identity-runtime.ts"
Cohesion: 0.11
Nodes (21): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+13 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (84): deliveryIntakeBlocker(), admitReadyCards(), IntakeContext, automaticLane(), firstBacklog(), hasTriagePromotion(), promotionBase(), promotionEffects() (+76 more)

### Community 103 - "notifications.ts"
Cohesion: 0.08
Nodes (33): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+25 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 105 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (17): finishLegacyItReadback(), pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+9 more)

### Community 106 - "brain-maintenance.ts"
Cohesion: 0.12
Nodes (21): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+13 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "pilot-delivery.ts"
Cohesion: 0.07
Nodes (19): noQuotaHold, ResumeProject, continueImplementation(), checkMail(), drainMail(), requestMail(), dispatchNightly(), drainDelivery() (+11 more)

### Community 110 - "redactEvidence"
Cohesion: 0.13
Nodes (25): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactEvidence(), admitRepairWaits(), COVERING, expiryEvent(), expiryId() (+17 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.11
Nodes (28): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+20 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 114 - "Offices"
Cohesion: 0.09
Nodes (6): QuestionNotifications, InFlightOperations, recoveryReadProject(), Offices, markCaptureStart(), SessionBridge

### Community 115 - "learning-events.ts"
Cohesion: 0.11
Nodes (26): LessonBrainAudit, LessonBrainOverlap, recordAcceptedKnowledge(), sameSubject(), knowledgeCitation(), lessonCitation(), WorkerKnowledgeResult, assertBriefingScope() (+18 more)

### Community 116 - "MaintenanceRun"
Cohesion: 0.14
Nodes (21): BrainStatusSchema, identity, unrelatedStoppedNightly(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), cmsOwns(), maintenanceIntakeOwner() (+13 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 118 - "source-review-boundary.ts"
Cohesion: 0.16
Nodes (20): sourceGap, coverage, sourceMarker, accessibilitySources(), dailyCheckpointRoute(), Project, assertSourceReviewCommand(), contains() (+12 more)

### Community 119 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (42): digest(), officeKnowledgeSnapshot(), lessonForProject(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose() (+34 more)

### Community 120 - "original-git.ts"
Cohesion: 0.18
Nodes (28): StageContext, classifyMarkedCommits(), readSuffix(), fetchMissingTips(), CorrectionAcceptance, hasCommit(), isSha(), Options (+20 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - ".emit"
Cohesion: 0.07
Nodes (42): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), requeueWaitedImplement(), enqueueMetadataRecovery(), laneRefusal (+34 more)

### Community 123 - "board-preflight.ts"
Cohesion: 0.11
Nodes (49): hasOrdinaryLaneWrite(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, intent(), receipt(), assertBoardAdmissionBinding(), assertBoardAdmissionClaim() (+41 more)

### Community 124 - "scheduled-features.ts"
Cohesion: 0.41
Nodes (13): currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+5 more)

### Community 125 - "proof-comment-qualification.ts"
Cohesion: 0.17
Nodes (16): CommentReceipt, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), TrackerEffects, AppTrialResult, nextStep() (+8 more)

### Community 126 - "time-ledger.ts"
Cohesion: 0.24
Nodes (13): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, clearUnsent(), dueUnsent(), markUnsent() (+5 more)

### Community 127 - "json-layers.ts"
Cohesion: 0.25
Nodes (10): unitsFrom(), decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE (+2 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.21
Nodes (21): costLedger(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost(), publishing (+13 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "write-boundary.ts"
Cohesion: 0.15
Nodes (21): GitHubAppConfig, operatorRollbackCredential(), GitHubIdentityRuntime, appToken(), bindingOf(), changeDigest(), claimRefusal(), executeGitHubWrite() (+13 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "route-activation.ts"
Cohesion: 0.16
Nodes (26): RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute(), proofRefusal() (+18 more)

### Community 134 - "Ticket"
Cohesion: 0.10
Nodes (26): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions (+18 more)

### Community 135 - "sanitize"
Cohesion: 0.06
Nodes (58): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+50 more)

### Community 136 - "effect.ts"
Cohesion: 0.09
Nodes (36): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+28 more)

### Community 137 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (55): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+47 more)

### Community 138 - "continue-ownership-read.ts"
Cohesion: 0.17
Nodes (19): OwnershipRead, continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource() (+11 more)

### Community 139 - "jiraBinding"
Cohesion: 0.04
Nodes (73): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), ctoChatPrompt(), jiraChatPrompt() (+65 more)

### Community 140 - "request.ts"
Cohesion: 0.07
Nodes (76): accountedWrite(), publishedHead(), sha(), MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure(), retirable() (+68 more)

### Community 141 - "pre-push-boundary.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 143 - "transport.ts"
Cohesion: 0.13
Nodes (21): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+13 more)

### Community 144 - "SourceScanArchive"
Cohesion: 0.17
Nodes (7): sourceReview(), CaptureRecipient, ArchiveBinding, ScanOrigin, prepareSourceEvidence(), ExpiredSourceArchive, SourceScanArchive

### Community 145 - "jira-attempts.ts"
Cohesion: 0.12
Nodes (22): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+14 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 147 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (17): captureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed (+9 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer (+2 more)

### Community 150 - "plans.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 151 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.20
Nodes (16): TelemetryReport, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 153 - "outbox.ts"
Cohesion: 0.08
Nodes (37): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+29 more)

### Community 154 - "supersedingDelivery"
Cohesion: 0.20
Nodes (13): projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext() (+5 more)

### Community 155 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 156 - "bare-value.ts"
Cohesion: 0.25
Nodes (13): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+5 more)

### Community 157 - "genuineGap"
Cohesion: 0.21
Nodes (12): apostropheEnd(), credentialSpans(), genuineGap(), labelBefore(), nameEnd(), nextAssignmentAt(), nonStringSpans(), ordered() (+4 more)

### Community 158 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 159 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.08
Nodes (48): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+40 more)

### Community 162 - "retired-completion.ts"
Cohesion: 0.14
Nodes (16): brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion, digest, file, followup (+8 more)

### Community 163 - "github-backlog.ts"
Cohesion: 0.14
Nodes (13): GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project, afterProviderCutoff(), backlogIdentity() (+5 more)

### Community 165 - "push-credentials.ts"
Cohesion: 0.32
Nodes (10): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+2 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "ownedPath"
Cohesion: 0.06
Nodes (78): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), assessOriginal() (+70 more)

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "ITDeskBlockers.tsx"
Cohesion: 0.19
Nodes (17): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), ITDeskBlockers() (+9 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 174 - "quota-writer-attribution.ts"
Cohesion: 0.27
Nodes (13): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+5 more)

### Community 175 - "run-evidence.ts"
Cohesion: 0.38
Nodes (5): comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), RunAccounting

### Community 176 - "workflow-log/assignment.ts"
Cohesion: 0.29
Nodes (11): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt(), WorkflowLogAssignment (+3 more)

### Community 177 - "spawn-command.ts"
Cohesion: 0.09
Nodes (30): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+22 more)

### Community 178 - "ref_node_path"
Cohesion: 0.04
Nodes (137): readRejection(), settledPushBoundary(), verifyOriginalLead(), allowed, continuationNativeReview(), continuationReviewArtifacts(), continuationWorkerProof(), negativeWorker() (+129 more)

### Community 179 - "time-readback.ts"
Cohesion: 0.23
Nodes (8): Ledger, Read, TimeLedger, missedSinceVerified(), Readback, READBACK_INTERVAL_MS, readBackTime(), SETTLE_MS

### Community 180 - "currentAssignment"
Cohesion: 0.09
Nodes (41): readBoundResult(), inspect(), assessDeliveryAuthority(), assessDeliveryEligibility(), gateRegisteredDelivery(), resolveDeliveryWork(), retiredStageClaim(), accountQuotaWait() (+33 more)

### Community 182 - "owned-artifact.ts"
Cohesion: 0.26
Nodes (11): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), acceptedCheckpointResult(), BoundedBytes, byteIdentity(), done() (+3 more)

### Community 183 - "admit-improvement.ts"
Cohesion: 0.15
Nodes (22): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementIntakeGate(), improvementManifest() (+14 more)

### Community 184 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 185 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 186 - "LessonsPanel.tsx"
Cohesion: 0.11
Nodes (33): lessonDecisionState(), OutboxLessonDecision(), evidenceText(), field(), jsonString(), opening(), LearningCoverage(), lessonIssueFeedback() (+25 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 189 - "postProofComment"
Cohesion: 0.53
Nodes (9): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId(), readProofComment() (+1 more)

### Community 190 - "codex-rollout.ts"
Cohesion: 0.33
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 191 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 194 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 195 - "cost-totals.ts"
Cohesion: 0.47
Nodes (5): awaitingEvidence(), CaptureContext, inCostWindow(), TicketCost, ticketCosts()

### Community 196 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 199 - "ref_node_crypto"
Cohesion: 0.10
Nodes (34): packedConsumerPnpmRepair(), sha256(), assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence() (+26 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 217 - "agents.ts"
Cohesion: 0.04
Nodes (70): followupReadOnly(), itChatPrompt(), slackSendPrompt(), slackVerifyPrompt(), SlackResultSchema, SlackVerificationSchema, HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE (+62 more)

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `.transaction`, `marker-adoption.ts`, `digest`, `project-graphql.ts`, `HistoryRefusal`, `run-retrospective.ts`, `TicketJob`, `intent.ts`, `decide-review.ts`, `provider-observation.ts`, `index.ts`, `resume-arrivals.ts`, `covered-alert/observe.ts`, `worker-runtime.ts`, `assignments.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `run-accounting.ts`, `process.ts`, `demand-facts.ts`, `deploy.ts`, `GitHubDelivery`, `incidents.ts`, `scheduled-work.ts`, `blocker-followups.ts`, `source-review-evidence.ts`, `github-check-selection.ts`, `github.ts`, `restore-artifacts.ts`, `ticket-stage-runner.ts`, `cms-handoff/ledger.ts`, `cms-handoff/capture.ts`, `investigations/ledger.ts`, `github/issue-publication.ts`, `assignment-poll.ts`, `coordination.ts`, `command.ts`, `verify-retirement.ts`, `jira-reads.ts`, `ci-publication.ts`, `time-scope.ts`, `statusField`, `scheduled-captures.ts`, `.getEffect`, `writer-admission.ts`, `record-trigger.ts`, `weekly-rollup.ts`, `resume-after-sign-in.ts`, `delivery-authority.ts`, `readiness/failed-check-diagnosis.ts`, `trial-comment.ts`, `jira-time.ts`, `classify-marked-commits.ts`, `maintenance/maintenance.ts`, `own-work.ts`, `marker-correction.ts`, `accessibility-sources.ts`, `controller-runtime.ts`, `link-draft-issue.ts`, `it-specialist.ts`, `daily-cto.ts`, `scheduler.ts`, `OfficeSnapshot`, `indeterminate`, `.save`, `restart-writer.ts`, `GitHubOperations`, `observe-github-merges.ts`, `identity-runtime.ts`, `linked-pickup.ts`, `notifications.ts`, `recover-it-handoff.ts`, `brain-maintenance.ts`, `pilot-delivery.ts`, `redactEvidence`, `session-bridge.ts`, `state-parts.ts`, `Offices`, `learning-events.ts`, `MaintenanceRun`, `source-review-boundary.ts`, `lesson-selection.ts`, `original-git.ts`, `.emit`, `board-preflight.ts`, `scheduled-features.ts`, `proof-comment-qualification.ts`, `time-ledger.ts`, `cost-ledger.ts`, `write-boundary.ts`, `session-bridge.ts`, `route-activation.ts`, `Ticket`, `sanitize`, `effect.ts`, `judge-resumes.ts`, `continue-ownership-read.ts`, `jiraBinding`, `request.ts`, `jira-attempts.ts`, `outbox.ts`, `supersedingDelivery`, `inspect.ts`, `pre-tool-vendor-readback.ts`, `retired-completion.ts`, `github-backlog.ts`, `push-credentials.ts`, `ownedPath`, `ITDeskBlockers.tsx`, `run-evidence.ts`, `workflow-log/assignment.ts`, `ref_node_path`, `time-readback.ts`, `currentAssignment`, `owned-artifact.ts`, `admit-improvement.ts`, `ref_node_crypto`, `agents.ts`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Should `.transaction` be split into smaller, more focused modules?**
  _Cohesion score 0.07148514851485148 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `marker-adoption.ts`, `digest`, `project-graphql.ts`, `HistoryRefusal`, `sanitize`, `effect.ts`, `run-retrospective.ts`, `OfficeSnapshot`, `request.ts`, `officeTime`, `decide-review.ts`, `App.tsx`, `resume-arrivals.ts`, `covered-alert/observe.ts`, `worker-runtime.ts`, `stopped-record.ts`, `delivery-retry.ts`, `outbox.ts`, `metadata-recheck-cards.ts`, `inspect.ts`, `GitHubDelivery`, `incidents.ts`, `scheduled-work.ts`, `ownedPath`, `github-check-selection.ts`, `workflow-log/assignment.ts`, `ref_node_path`, `currentAssignment`, `coordination.ts`, `owned-artifact.ts`, `verify-retirement.ts`, `ci-publication.ts`, `statusField`, `shared.ts`, `scheduled-captures.ts`, `.getEffect`, `writer-admission.ts`, `record-trigger.ts`, `delivery-authority.ts`, `readiness/failed-check-diagnosis.ts`, `recovery-read-scope.ts`, `marker-correction.ts`, `link-draft-issue.ts`, `it-specialist.ts`, `scheduler.ts`, `restart-writer.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `notifications.ts`, `MaintenanceRun`, `original-git.ts`, `board-preflight.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.04208079046788724 - nodes in this community are weakly interconnected._
- **Why does `officeTime()` connect `officeTime` to `cost-ledger.ts`, `sanitize`, `OfficeSnapshot`, `Button`, `request.ts`, `App.tsx`, `work.ts`, `delivery-retry.ts`, `deploy.ts`, `GitHubDelivery`, `ITDeskBlockers.tsx`, `ref_node_path`, `coordination.ts`, `metered-runner.ts`, `LessonsPanel.tsx`, `statusField`, `index.tsx`, `readiness/failed-check-diagnosis.ts`, `it-specialist.ts`, `daily-cto.ts`, `OfficeSnapshot`, `restart-writer.ts`, `GitHubOperations`, `brain-maintenance.ts`, `.emit`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07429526994744386 - nodes in this community are weakly interconnected._
- **Should `SettingsPanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0655631288542681 - nodes in this community are weakly interconnected._