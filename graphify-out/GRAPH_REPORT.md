# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1756 files · ~779,096 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9592 nodes · 44009 edges · 220 communities (210 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1360 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b9f3945b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- features/commands.ts
- worker-runtime.ts
- metadata-admission.ts
- activeEffectId
- repair-selection.ts
- HistoryRefusal
- stage-result-schema.ts
- incidents/routes.ts
- OfficeSnapshot
- run-retrospective.ts
- holdReason
- MapView.tsx
- officeTime
- intent.ts
- decide-review.ts
- github-workflows.ts
- App.tsx
- index.ts
- resume-arrivals.ts
- covered-alert/observe.ts
- readBoundedNoFollowSync
- judge-resumes.ts
- stopped-record.ts
- assignments.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- offices.ts
- process.ts
- service-health.ts
- api-routes.ts
- deploy.ts
- OfficeScene.tsx
- workKey
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- readable-jira-comment.ts
- source-review-evidence.ts
- github-check-selection.ts
- github.ts
- check-restore.ts
- ticket-stage-runner.ts
- features.ts
- cms-handoff/ledger.ts
- deploy-command.ts
- producer.ts
- investigations/ledger.ts
- run-accounting.ts
- github/issue-publication.ts
- assignment-poll.ts
- coordination.ts
- ref_zod
- handover-cms.ts
- verify-retirement.ts
- setup-stop-cap.ts
- call-scope.ts
- TicketJob
- time-scope.ts
- project-graphql.ts
- release-manifest.ts
- sanitize
- shared.ts
- scheduled-captures.ts
- record-trigger.ts
- .getEffect
- coordination-pump.ts
- record-trigger.ts
- weekly-rollup.ts
- cx
- resume-after-sign-in.ts
- team-conversation-pump.ts
- JiraIssuePublisher
- projects.ts
- readiness/failed-check-diagnosis.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- Inspector.tsx
- maintenance/maintenance.ts
- backup-stores.ts
- own-work.ts
- marker-correction.ts
- AssignmentKnowledge.tsx
- controller-runtime.ts
- effect.ts
- it-specialist.ts
- daily-cto.ts
- Store
- OfficeSnapshot
- indeterminate
- jiraBinding
- common.cjs
- RateLimitSamples
- restart-writer.ts
- merge-wiki-sync.cjs
- security.ts
- app-config.ts
- QuestionStepper.tsx
- observe-github-merges.ts
- identity-runtime.ts
- handsOff
- conversations/slack.ts
- credential-spans.ts
- quota-governor.ts
- assertMetadataBinding
- backup-stores.ts
- audit-plan-candidates.cjs
- pilot-delivery.ts
- draft-provenance.ts
- session-bridge.ts
- ref_node_sqlite
- routing.cjs
- Offices
- knowledge.ts
- work.ts
- on-merge-sync.cjs
- source-review-boundary.ts
- lesson-selection.ts
- original-git.ts
- archive-plan.cjs
- http/commands.ts
- retry-entry.ts
- scheduled-features.ts
- store/effects.ts
- time-ledger.ts
- attested-metadata-advisories.ts
- cost-ledger.ts
- poll-timings.ts
- owner-merged-stopped.ts
- session-bridge.ts
- harness-baseline.ts
- route-activation.ts
- replay.ts
- conversations/conversations.ts
- retire-backlogged.ts
- redactEvidence
- digest
- project-bindings.ts
- github-readiness.ts
- pre-push-boundary.ts
- session-context-file.ts
- transport.ts
- source-scan-archive.ts
- jira-attempts.ts
- session-scope.ts
- cms-handoff/capture.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- release-marker-policy.ts
- telemetry/report.ts
- outbox.ts
- publish-metadata.ts
- inspect.ts
- prewriter.ts
- observe-metadata-patch.ts
- metadata-context.ts
- CommandRegistry
- ref_node_child_process
- vendor-readback-action.ts
- command
- github-backlog.ts
- RecoveryReadEvidence
- push-credentials.ts
- claude-session-inventory.ts
- closeout-recovery.ts
- serve-graph.cjs
- audit.ts
- reconcile-merges.cjs
- ServiceHealthPanel.tsx
- refresh-issue-state.cjs
- DeploymentFence
- quota-writer-attribution.ts
- pnpm-age-violation.ts
- select-attempt.ts
- spawn-command.ts
- artifact
- request-contract.ts
- currentAssignment
- write-inventory.ts
- store.ts
- admit-improvement.ts
- validate_wiki_pr_body.cjs
- cms-source-coverage.ts
- call-ledger.ts
- validate_pr_body.cjs
- dates.cjs
- postProofComment
- projectPolicy
- unit-test-scope.mjs
- extract-worker.mjs
- seeded-office-lessons.ts
- restoreInPlace
- route-entry.ts
- dependabot-tracker-timeline.ts
- metadata-park-words.ts
- commit-object.ts
- jira-azure/issue-publication.ts
- pr-body.ts
- FeatureWorkflow
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- history-archive.ts
- source-comparison-packet.ts
- LiveSession
- session-snapshot-cleanup.ts
- contracts/failed-check-diagnosis.ts
- reuse-quality.mjs
- unblock-brief.ts
- agents.ts
- delivery-ownership.ts
- packed-consumer-pnpm.ts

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

## Communities (220 total, 10 thin omitted)

### Community 0 - "features/commands.ts"
Cohesion: 0.10
Nodes (47): commandFeature(), reviewQuestions(), assertEnrollable(), readEvidence(), automaticIntakeWait(), helperTelemetry(), DELAYS, MAX_EXECUTIONS (+39 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (40): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+32 more)

### Community 2 - "metadata-admission.ts"
Cohesion: 0.15
Nodes (27): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, matchesAttestedRevision(), attestedDescriptionProof(), uneditedDescription() (+19 more)

### Community 3 - "activeEffectId"
Cohesion: 0.08
Nodes (67): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+59 more)

### Community 4 - "repair-selection.ts"
Cohesion: 0.07
Nodes (41): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), validModelSetting(), effort (+33 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (53): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+45 more)

### Community 6 - "stage-result-schema.ts"
Cohesion: 0.06
Nodes (49): ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same() (+41 more)

### Community 7 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (56): citationFault(), CitationSchema, SourceVersions, inHistoryOf(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+48 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (87): deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+79 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (57): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+49 more)

### Community 10 - "holdReason"
Cohesion: 0.04
Nodes (116): currentBoundWorker(), readBoundRecovery(), removeAdoptedClone(), findingsBlock(), OPEN_FINDINGS_STOP, withoutReviewAdvisories(), draftNoteIds(), Job (+108 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.05
Nodes (76): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+68 more)

### Community 12 - "officeTime"
Cohesion: 0.09
Nodes (50): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+42 more)

### Community 13 - "intent.ts"
Cohesion: 0.13
Nodes (26): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+18 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.05
Nodes (104): assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), quotaWriterReview() (+96 more)

### Community 15 - "github-workflows.ts"
Cohesion: 0.15
Nodes (21): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+13 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (64): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+56 more)

### Community 17 - "index.ts"
Cohesion: 0.07
Nodes (25): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+17 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.12
Nodes (60): canonical(), checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume(), ResumeAdmission (+52 more)

### Community 19 - "covered-alert/observe.ts"
Cohesion: 0.05
Nodes (90): OwnerCloseoutBoard, coveredAuthority(), coveredEffects(), trackingIdentity(), coveredIssueReadback(), closure(), comment(), AlertContext (+82 more)

### Community 20 - "readBoundedNoFollowSync"
Cohesion: 0.09
Nodes (31): LOCAL_BINDINGS, readBoundedNoFollowSync(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, CommandFailure (+23 more)

### Community 21 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (48): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+40 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.09
Nodes (52): boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), normalizeCause(), IncidentCollector, featureRecord() (+44 more)

### Community 23 - "assignments.ts"
Cohesion: 0.08
Nodes (28): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+20 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (55): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+47 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (82): ProjectCard, requireDeliveryAuthority(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE (+74 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (39): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+31 more)

### Community 27 - "offices.ts"
Cohesion: 0.09
Nodes (34): currentOutbox(), deliveryRetryDecisions(), WriterEvidence, compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites() (+26 more)

### Community 28 - "process.ts"
Cohesion: 0.08
Nodes (54): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt(), artifactPath() (+46 more)

### Community 29 - "service-health.ts"
Cohesion: 0.10
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+16 more)

### Community 30 - "api-routes.ts"
Cohesion: 0.11
Nodes (31): Link, linkFeature(), assertQuestionVisibility(), featureRoute(), implementationContinuationRoute(), goalHistory(), ROOT, apiRoute() (+23 more)

### Community 31 - "deploy.ts"
Cohesion: 0.09
Nodes (59): Body, DeploymentFenceState, fenceTokenDigest(), abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS (+51 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+53 more)

### Community 33 - "workKey"
Cohesion: 0.05
Nodes (97): assessOriginal(), privatePath(), readOriginalWriter(), inventory(), readArtifact(), requireProof(), checkAdoption(), activationAuditResponseSchema() (+89 more)

### Community 34 - "incidents.ts"
Cohesion: 0.08
Nodes (53): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), mailboxFreeze(), details() (+45 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (44): stoppedDeliveryTitle(), gateRegisteredDelivery(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved(), gateFeatureWork(), freshOwnershipRead() (+36 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+48 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "readable-jira-comment.ts"
Cohesion: 0.13
Nodes (24): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+16 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (60): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+52 more)

### Community 40 - "github-check-selection.ts"
Cohesion: 0.17
Nodes (23): CurrentChecksFailed, checksFailed(), checksPassed(), checksPending(), CheckStillFinishing, CurrentChecksWait, currentMergeChecks(), pass() (+15 more)

### Community 41 - "github.ts"
Cohesion: 0.05
Nodes (74): disqualifiedPlacements, initialBacklogStatus(), withGitHubOperation(), responseBody(), boardStatusIdentity(), Field, issueBoardValue(), Option (+66 more)

### Community 42 - "check-restore.ts"
Cohesion: 0.10
Nodes (42): backupDependencies(), record(), RecoveryDependency, BackupEntry, BackupInput, BackupInventory, backupStores(), INVENTORY_FILE (+34 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (66): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+58 more)

### Community 44 - "features.ts"
Cohesion: 0.11
Nodes (24): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+16 more)

### Community 45 - "cms-handoff/ledger.ts"
Cohesion: 0.20
Nodes (12): captureEvidence, CmsHandoffObservation, instant, observation, positive, sha256, cmsIssueOwner, cmsSourceHandoffPolicy (+4 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.09
Nodes (49): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+41 more)

### Community 47 - "producer.ts"
Cohesion: 0.12
Nodes (25): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+17 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (49): diagnosticSnapshot(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests() (+41 more)

### Community 49 - "run-accounting.ts"
Cohesion: 0.06
Nodes (50): BoundedRead, CompletionReader, CodexRollout, codexHome(), summary(), HELPER_STDOUT_MAX_BYTES, helperAccounting(), CacheWriteDuration (+42 more)

### Community 50 - "github/issue-publication.ts"
Cohesion: 0.06
Nodes (50): featureById(), GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+42 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (42): rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), boundDashboard(), dashboardBindings, DashboardDisposition (+34 more)

### Community 52 - "coordination.ts"
Cohesion: 0.06
Nodes (29): savePickup(), dependencyCompletionKey(), completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), legacy (+21 more)

### Community 53 - "ref_zod"
Cohesion: 0.06
Nodes (42): file, folder, logs, root, qualify(), checkIncidents(), incident, ledger (+34 more)

### Community 54 - "handover-cms.ts"
Cohesion: 0.22
Nodes (6): project, [projectId, jobId, ...extra], file, project, root, projectById()

### Community 55 - "verify-retirement.ts"
Cohesion: 0.15
Nodes (23): [id, job, ...extra], project, matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims() (+15 more)

### Community 56 - "setup-stop-cap.ts"
Cohesion: 0.10
Nodes (30): currentEnvironmentWait(), environmentWait(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops() (+22 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.08
Nodes (46): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+38 more)

### Community 58 - "TicketJob"
Cohesion: 0.04
Nodes (102): BasePreflightBoardRetry, writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+94 more)

### Community 59 - "time-scope.ts"
Cohesion: 0.15
Nodes (24): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+16 more)

### Community 60 - "project-graphql.ts"
Cohesion: 0.07
Nodes (77): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+69 more)

### Community 61 - "release-manifest.ts"
Cohesion: 0.09
Nodes (37): runningRevision(), runningRevision(), DATA, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+29 more)

### Community 62 - "sanitize"
Cohesion: 0.13
Nodes (26): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS (+18 more)

### Community 63 - "shared.ts"
Cohesion: 0.10
Nodes (45): unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, protectedAlertOriginal() (+37 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (62): automaticPickupStatus(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), enrolled(), assessmentSignal() (+54 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.12
Nodes (34): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+26 more)

### Community 66 - ".getEffect"
Cohesion: 0.05
Nodes (78): resumeParked(), Assignment, assignUnownedIssue(), retainsOwners(), GitHubOperations, appCredential(), operatorRollbackCredential(), HISTORICAL_ASSIGNEE (+70 more)

### Community 67 - "coordination-pump.ts"
Cohesion: 0.16
Nodes (32): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+24 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.11
Nodes (37): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), LEARNING_BASELINES, maintainLearning(), configureKnowledge(), clip() (+29 more)

### Community 69 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (32): deliveryMetrics(), median(), expireLearningPackets(), packetReferences(), learningMetrics(), expireLessons(), expiring(), graduateLessons() (+24 more)

### Community 70 - "cx"
Cohesion: 0.06
Nodes (103): Conversation(), send(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, Outbox(), slackMessageStatus() (+95 more)

### Community 71 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 72 - "team-conversation-pump.ts"
Cohesion: 0.11
Nodes (33): assertConversationReadback(), pump(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake() (+25 more)

### Community 73 - "JiraIssuePublisher"
Cohesion: 0.14
Nodes (9): externalPlanGap(), verifyFeatureEnhance(), JiraFeaturePublisher, contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain() (+1 more)

### Community 74 - "projects.ts"
Cohesion: 0.05
Nodes (76): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+68 more)

### Community 75 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.15
Nodes (25): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+17 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (41): quotaLinkedPR(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+33 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.11
Nodes (37): ProofComment, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial() (+29 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.10
Nodes (38): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+30 more)

### Community 79 - "Inspector.tsx"
Cohesion: 0.14
Nodes (25): BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), breadcrumb(), DrawerEntry, drawerPageState(), DrawerPath (+17 more)

### Community 80 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (40): maintenancePolicies(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+32 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.08
Nodes (39): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+31 more)

### Community 82 - "own-work.ts"
Cohesion: 0.12
Nodes (25): nextAttemptAt(), finishedSubjectResolution(), jiraQueueProgress(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss() (+17 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.08
Nodes (61): StageContext, readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection() (+53 more)

### Community 84 - "AssignmentKnowledge.tsx"
Cohesion: 0.15
Nodes (18): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), documentText(), DocumentPreview(), empty (+10 more)

### Community 85 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (20): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+12 more)

### Community 86 - "effect.ts"
Cohesion: 0.07
Nodes (54): NOT_AT_TARGET, CARD_STATUS_QUERY, readBackSavedDraftUpdates(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), HarnessEffect (+46 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.13
Nodes (22): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+14 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.07
Nodes (34): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+26 more)

### Community 89 - "Store"
Cohesion: 0.04
Nodes (47): ConversationRetry, reconcileConversation(), accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), CorrectionStep (+39 more)

### Community 90 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (113): checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+105 more)

### Community 91 - "indeterminate"
Cohesion: 0.11
Nodes (36): Classification, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+28 more)

### Community 92 - "jiraBinding"
Cohesion: 0.08
Nodes (73): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail() (+65 more)

### Community 93 - "common.cjs"
Cohesion: 0.18
Nodes (23): connections(), fs, main(), path, atomicWrite(), crypto, ensureInside(), { execFileSync } (+15 more)

### Community 94 - "RateLimitSamples"
Cohesion: 0.12
Nodes (8): GitHubCalls, AppPrincipals, QuotaGovernor, iso(), of(), RateLimitSamples, Resource, view()

### Community 95 - "restart-writer.ts"
Cohesion: 0.12
Nodes (34): quotaEffects(), readQuotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+26 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "security.ts"
Cohesion: 0.13
Nodes (17): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+9 more)

### Community 98 - "app-config.ts"
Cohesion: 0.32
Nodes (14): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+6 more)

### Community 99 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "identity-runtime.ts"
Cohesion: 0.07
Nodes (35): GitHubAppConfig, KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource() (+27 more)

### Community 102 - "handsOff"
Cohesion: 0.08
Nodes (76): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+68 more)

### Community 103 - "conversations/slack.ts"
Cohesion: 0.07
Nodes (37): finishLegacyItReadback(), reconcileNoticeConfirmations(), comparableSlackText(), finishSupersededReadback(), labelIsUrl(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack() (+29 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 105 - "quota-governor.ts"
Cohesion: 0.15
Nodes (15): GitHubMonitor, backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, noQuotaHold, PROBE_INTERVAL_MS, QuotaGate, QuotaHold (+7 more)

### Community 106 - "assertMetadataBinding"
Cohesion: 0.22
Nodes (21): assertAttestedSelection(), assessPRMetadata(), originalProposal(), savedMetadataAssessment(), validateSaved(), metadataClaim(), assertMetadataBinding(), metadataAppliesToHead() (+13 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "pilot-delivery.ts"
Cohesion: 0.05
Nodes (28): MergeNotifications, ResumeProject, AzureMonitor, candidateBranchMoved(), continueImplementation(), JiraOperations, requestMail(), dispatchNightly() (+20 more)

### Community 110 - "draft-provenance.ts"
Cohesion: 0.15
Nodes (23): closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists() (+15 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "ref_node_sqlite"
Cohesion: 0.12
Nodes (19): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema() (+11 more)

### Community 113 - "routing.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), path, { spawnSync }, frontmatterProblems(), main(), parseArgs(), usage() (+25 more)

### Community 114 - "Offices"
Cohesion: 0.11
Nodes (5): QuestionNotifications, InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 115 - "knowledge.ts"
Cohesion: 0.06
Nodes (52): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), LessonBrainAudit (+44 more)

### Community 116 - "work.ts"
Cohesion: 0.10
Nodes (26): CheckpointEligibility, effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness (+18 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.18
Nodes (24): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render() (+16 more)

### Community 118 - "source-review-boundary.ts"
Cohesion: 0.22
Nodes (16): sourceGap, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 119 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (44): BrainOverlap, guidanceExcerpt(), digest(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose() (+36 more)

### Community 120 - "original-git.ts"
Cohesion: 0.13
Nodes (35): readQuotaCandidate(), ClassifyInput, fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation (+27 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+16 more)

### Community 122 - "http/commands.ts"
Cohesion: 0.07
Nodes (44): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+36 more)

### Community 123 - "retry-entry.ts"
Cohesion: 0.21
Nodes (19): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+11 more)

### Community 124 - "scheduled-features.ts"
Cohesion: 0.45
Nodes (12): currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff(), sameBinding() (+4 more)

### Community 125 - "store/effects.ts"
Cohesion: 0.20
Nodes (13): CommentReceipt, AppTrialResult, nextStep(), trialResult(), EffectOperation, EffectVerification, WriterRefused, EffectVerificationReason (+5 more)

### Community 126 - "time-ledger.ts"
Cohesion: 0.24
Nodes (12): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, readBackTime(), clearUnsent() (+4 more)

### Community 127 - "attested-metadata-advisories.ts"
Cohesion: 0.18
Nodes (19): namedRepairIds(), acceptedConflictUpdate(), attestedMetadataAdvisories(), isAttestedMetadataFinding(), openAdvisory(), retainsMetadataAdvisories(), conflictMetadataAdvisories(), uniquelyAdvisory() (+11 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.22
Nodes (20): costLedger(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost(), publishing (+12 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "owner-merged-stopped.ts"
Cohesion: 0.19
Nodes (19): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+11 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "route-activation.ts"
Cohesion: 0.17
Nodes (25): RollbackEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute(), proofRefusal(), revokeRoute() (+17 more)

### Community 134 - "replay.ts"
Cohesion: 0.15
Nodes (19): blobJson(), cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree, hasExpectedHeading() (+11 more)

### Community 135 - "conversations/conversations.ts"
Cohesion: 0.09
Nodes (34): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpIT() (+26 more)

### Community 136 - "retire-backlogged.ts"
Cohesion: 0.10
Nodes (31): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+23 more)

### Community 137 - "redactEvidence"
Cohesion: 0.06
Nodes (64): sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+56 more)

### Community 138 - "digest"
Cohesion: 0.07
Nodes (44): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, Candidate, recordedPush(), readRejection() (+36 more)

### Community 139 - "project-bindings.ts"
Cohesion: 0.08
Nodes (44): az(), buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+36 more)

### Community 140 - "github-readiness.ts"
Cohesion: 0.04
Nodes (111): pendingQuotaWriter(), pendingCoveredBinding(), adoptedQuotaWriter(), assessDeliveryEligibility(), deliveryHumanHeld(), incompleteDeliveryWriters(), botAccount(), LABEL (+103 more)

### Community 141 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "transport.ts"
Cohesion: 0.11
Nodes (24): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, WorkflowAuditTransport, captureWorkflowLog() (+16 more)

### Community 144 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (19): sourceReview(), CaptureRecipient, maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed (+11 more)

### Community 145 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (25): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+17 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "cms-handoff/capture.ts"
Cohesion: 0.18
Nodes (14): cmsCaptureContext(), CmsCaptureRefusal, CmsCaptureWitness, originShape, payloadShape, proofStage(), responseShape, verifyCmsCapture() (+6 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.12
Nodes (12): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+4 more)

### Community 150 - "plans.cjs"
Cohesion: 0.16
Nodes (22): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+14 more)

### Community 151 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+7 more)

### Community 153 - "outbox.ts"
Cohesion: 0.07
Nodes (43): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+35 more)

### Community 154 - "publish-metadata.ts"
Cohesion: 0.21
Nodes (17): Binding, Content, matchesAttestedWrite(), verifyAttestedPostWrite(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit (+9 more)

### Community 155 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 156 - "prewriter.ts"
Cohesion: 0.23
Nodes (13): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion() (+5 more)

### Community 157 - "observe-metadata-patch.ts"
Cohesion: 0.20
Nodes (16): comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource, refField() (+8 more)

### Community 158 - "metadata-context.ts"
Cohesion: 0.27
Nodes (12): attestedPredecessor(), bindMetadata(), metadataAdmissionRefusal(), settledEarlierMetadataRepair(), dispatchedMetadataEffect(), savedMetadataReview(), Binding, keys() (+4 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 161 - "vendor-readback-action.ts"
Cohesion: 0.08
Nodes (50): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+42 more)

### Community 162 - "command"
Cohesion: 0.08
Nodes (25): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion (+17 more)

### Community 163 - "github-backlog.ts"
Cohesion: 0.48
Nodes (6): afterProviderCutoff(), backlogIdentity(), currentBacklogArrival(), observeBacklog(), GitHubBoard, TriageSettings

### Community 165 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "closeout-recovery.ts"
Cohesion: 0.08
Nodes (53): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+45 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "audit.ts"
Cohesion: 0.09
Nodes (40): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+32 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "ServiceHealthPanel.tsx"
Cohesion: 0.13
Nodes (27): assignmentDiagnostics(), diagnosticContext(), followUpPicture(), publishITReport(), blockedSummary(), itAgent(), itDiagnostics(), itFollowUpView() (+19 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 174 - "quota-writer-attribution.ts"
Cohesion: 0.15
Nodes (23): done(), readBoundedNoFollow(), attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt() (+15 more)

### Community 175 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 176 - "select-attempt.ts"
Cohesion: 0.29
Nodes (6): LogSelection, Selection, WorkflowLogAssignment, WorkflowLogGap, WorkflowLogInput, WorkflowLogOwner

### Community 177 - "spawn-command.ts"
Cohesion: 0.08
Nodes (34): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+26 more)

### Community 178 - "artifact"
Cohesion: 0.08
Nodes (69): partialLocalCleanupCandidate(), savedActivationFailure(), continuationNativeReview(), continuationWorkerProof(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence() (+61 more)

### Community 179 - "request-contract.ts"
Cohesion: 0.21
Nodes (13): savedStageCompletion(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats() (+5 more)

### Community 180 - "currentAssignment"
Cohesion: 0.05
Nodes (75): recoverCTOInput(), readBoundResult(), inspect(), originalWriterPull(), assessDeliveryAuthority(), DeliveryAuthorityInput, resolveDeliveryWork(), retiredStageClaim() (+67 more)

### Community 181 - "write-inventory.ts"
Cohesion: 0.16
Nodes (10): boardAction(), InventoryEntry, Publisher, sharedPublishers(), worker(), WRITE_INVENTORY, MUTATIONS, routeMutations() (+2 more)

### Community 182 - "store.ts"
Cohesion: 0.04
Nodes (79): outputs, originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), assessmentDomain, assessmentSubject(), hash (+71 more)

### Community 183 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (17): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+9 more)

### Community 184 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 185 - "cms-source-coverage.ts"
Cohesion: 0.26
Nodes (12): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), CMS_COVERAGE_SOURCE, CmsSourceCoverageMode (+4 more)

### Community 186 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 189 - "postProofComment"
Cohesion: 0.53
Nodes (9): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId(), readProofComment() (+1 more)

### Community 190 - "projectPolicy"
Cohesion: 0.41
Nodes (10): cmsHandoffHistory(), cmsHandoffSubject(), cmsIssueBinding(), decode(), recordCmsHandoff(), refuse(), verifyCmsHandoff(), cmsHandoffView() (+2 more)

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

### Community 195 - "route-entry.ts"
Cohesion: 0.31
Nodes (9): conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), ActiveEntry, RouteEntry, canonicalDigest(), canonicalJson() (+1 more)

### Community 196 - "dependabot-tracker-timeline.ts"
Cohesion: 0.29
Nodes (9): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+1 more)

### Community 197 - "metadata-park-words.ts"
Cohesion: 0.36
Nodes (10): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+2 more)

### Community 198 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 199 - "jira-azure/issue-publication.ts"
Cohesion: 0.09
Nodes (41): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+33 more)

### Community 200 - "pr-body.ts"
Cohesion: 0.29
Nodes (9): commitlintRejection(), developerPRContent(), Execute, lintPRContent(), officePRContent(), parseDeveloperPR(), PRContent, prContent() (+1 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "history-archive.ts"
Cohesion: 0.40
Nodes (7): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS

### Community 211 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 212 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 214 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.53
Nodes (7): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail(), failedCheckLink()

### Community 215 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 216 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 217 - "agents.ts"
Cohesion: 0.04
Nodes (81): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+73 more)

### Community 218 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `features/commands.ts`, `worker-runtime.ts`, `metadata-admission.ts`, `activeEffectId`, `HistoryRefusal`, `run-retrospective.ts`, `holdReason`, `intent.ts`, `decide-review.ts`, `github-workflows.ts`, `resume-arrivals.ts`, `covered-alert/observe.ts`, `readBoundedNoFollowSync`, `judge-resumes.ts`, `assignments.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `offices.ts`, `process.ts`, `api-routes.ts`, `workKey`, `scheduled-work.ts`, `blocker-followups.ts`, `readable-jira-comment.ts`, `source-review-evidence.ts`, `github.ts`, `check-restore.ts`, `ticket-stage-runner.ts`, `cms-handoff/ledger.ts`, `investigations/ledger.ts`, `run-accounting.ts`, `github/issue-publication.ts`, `assignment-poll.ts`, `coordination.ts`, `ref_zod`, `verify-retirement.ts`, `setup-stop-cap.ts`, `TicketJob`, `time-scope.ts`, `project-graphql.ts`, `sanitize`, `shared.ts`, `scheduled-captures.ts`, `.getEffect`, `coordination-pump.ts`, `record-trigger.ts`, `weekly-rollup.ts`, `resume-after-sign-in.ts`, `team-conversation-pump.ts`, `JiraIssuePublisher`, `trial-comment.ts`, `jira-time.ts`, `maintenance/maintenance.ts`, `backup-stores.ts`, `own-work.ts`, `marker-correction.ts`, `controller-runtime.ts`, `effect.ts`, `it-specialist.ts`, `daily-cto.ts`, `OfficeSnapshot`, `indeterminate`, `jiraBinding`, `restart-writer.ts`, `observe-github-merges.ts`, `identity-runtime.ts`, `handsOff`, `conversations/slack.ts`, `quota-governor.ts`, `pilot-delivery.ts`, `draft-provenance.ts`, `session-bridge.ts`, `ref_node_sqlite`, `Offices`, `knowledge.ts`, `source-review-boundary.ts`, `lesson-selection.ts`, `original-git.ts`, `http/commands.ts`, `retry-entry.ts`, `scheduled-features.ts`, `store/effects.ts`, `time-ledger.ts`, `attested-metadata-advisories.ts`, `cost-ledger.ts`, `owner-merged-stopped.ts`, `route-activation.ts`, `conversations/conversations.ts`, `retire-backlogged.ts`, `redactEvidence`, `digest`, `project-bindings.ts`, `github-readiness.ts`, `jira-attempts.ts`, `cms-handoff/capture.ts`, `outbox.ts`, `publish-metadata.ts`, `inspect.ts`, `prewriter.ts`, `observe-metadata-patch.ts`, `metadata-context.ts`, `vendor-readback-action.ts`, `command`, `github-backlog.ts`, `push-credentials.ts`, `closeout-recovery.ts`, `ServiceHealthPanel.tsx`, `artifact`, `request-contract.ts`, `currentAssignment`, `store.ts`, `admit-improvement.ts`, `projectPolicy`, `route-entry.ts`, `dependabot-tracker-timeline.ts`, `jira-azure/issue-publication.ts`, `pr-body.ts`, `FeatureWorkflow`, `source-comparison-packet.ts`, `agents.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `features/commands.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10443307757885763 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `features/commands.ts`, `cost-ledger.ts`, `worker-runtime.ts`, `activeEffectId`, `incidents/routes.ts`, `retire-backlogged.ts`, `redactEvidence`, `holdReason`, `digest`, `github-readiness.ts`, `project-bindings.ts`, `intent.ts`, `source-scan-archive.ts`, `index.ts`, `jira-attempts.ts`, `cms-handoff/capture.ts`, `readBoundedNoFollowSync`, `assignments.ts`, `offices.ts`, `process.ts`, `service-health.ts`, `api-routes.ts`, `deploy.ts`, `CommandRegistry`, `workKey`, `vendor-readback-action.ts`, `readable-jira-comment.ts`, `closeout-recovery.ts`, `source-review-evidence.ts`, `github.ts`, `ticket-stage-runner.ts`, `cms-handoff/ledger.ts`, `deploy-command.ts`, `producer.ts`, `github/issue-publication.ts`, `coordination.ts`, `ref_zod`, `currentAssignment`, `verify-retirement.ts`, `admit-improvement.ts`, `store.ts`, `TicketJob`, `call-scope.ts`, `project-graphql.ts`, `release-manifest.ts`, `projectPolicy`, `.getEffect`, `weekly-rollup.ts`, `jira-azure/issue-publication.ts`, `pr-body.ts`, `JiraIssuePublisher`, `FeatureWorkflow`, `jira-time.ts`, `maintenance/maintenance.ts`, `controller-runtime.ts`, `effect.ts`, `Store`, `agents.ts`, `jiraBinding`, `restart-writer.ts`, `observe-github-merges.ts`, `identity-runtime.ts`, `quota-governor.ts`, `pilot-delivery.ts`, `draft-provenance.ts`, `session-bridge.ts`, `original-git.ts`, `http/commands.ts`, `time-ledger.ts`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0629800307219662 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `worker-runtime.ts`, `metadata-admission.ts`, `activeEffectId`, `owner-merged-stopped.ts`, `retire-backlogged.ts`, `run-retrospective.ts`, `holdReason`, `digest`, `github-readiness.ts`, `OfficeSnapshot`, `decide-review.ts`, `officeTime`, `resume-arrivals.ts`, `covered-alert/observe.ts`, `readBoundedNoFollowSync`, `stopped-record.ts`, `delivery-retry.ts`, `outbox.ts`, `metadata-recheck-cards.ts`, `publish-metadata.ts`, `prewriter.ts`, `inspect.ts`, `metadata-context.ts`, `offices.ts`, `workKey`, `scheduled-work.ts`, `closeout-recovery.ts`, `github-check-selection.ts`, `ticket-stage-runner.ts`, `artifact`, `assignment-poll.ts`, `currentAssignment`, `store.ts`, `verify-retirement.ts`, `call-scope.ts`, `project-graphql.ts`, `shared.ts`, `scheduled-captures.ts`, `coordination-pump.ts`, `record-trigger.ts`, `cx`, `pr-body.ts`, `team-conversation-pump.ts`, `readiness/failed-check-diagnosis.ts`, `recovery-read-scope.ts`, `marker-correction.ts`, `effect.ts`, `it-specialist.ts`, `contracts/failed-check-diagnosis.ts`, `Store`, `OfficeSnapshot`, `restart-writer.ts`, `observe-github-merges.ts`, `handsOff`, `conversations/slack.ts`, `assertMetadataBinding`, `draft-provenance.ts`, `work.ts`, `original-git.ts`, `retry-entry.ts`, `attested-metadata-advisories.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `metadata-admission.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14772727272727273 - nodes in this community are weakly interconnected._
- **Should `activeEffectId` be split into smaller, more focused modules?**
  _Cohesion score 0.08064516129032258 - nodes in this community are weakly interconnected._