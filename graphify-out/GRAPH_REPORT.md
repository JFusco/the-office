# Graph Report - the-office  (2026-12-31)

## Corpus Check
- 2086 files · ~972,015 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11603 nodes · 56196 edges · 215 communities (206 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1577 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `293ce9e3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- process.ts
- publish-metadata.ts
- MapView.tsx
- officeTime
- weekly-rollup.ts
- write-boundary.ts
- copy.ts
- run-retrospective.ts
- resume-arrivals.ts
- azure.ts
- decide-review.ts
- recovery-read-scope.ts
- metered-runner.ts
- http/commands.ts
- metadata-recheck-cards.ts
- retrospective-subject.ts
- promotion-pr.ts
- workflow-audit/audit.ts
- .getEffect
- security.ts
- App.tsx
- .transaction
- incidents/routes.ts
- index.tsx
- .save
- deploy-plan.ts
- jiraBinding
- resume-arrivals.ts
- .save
- review-dependencies.ts
- incidents.ts
- vendor-issue.ts
- shared.ts
- ref_node_crypto
- tracking-issue.ts
- digest
- trial-pr-edit.ts
- ref_node_sqlite
- knowledge.ts
- projects.ts
- worker-runtime.ts
- investigations/ledger.ts
- assignment-prompt.ts
- GitHubDelivery
- stopped-record.ts
- scheduled-captures.ts
- original-git.ts
- metadata-context.ts
- cx
- admit-improvement.ts
- OfficeSnapshot
- delivery-task.ts
- credential-spans.ts
- JiraIssuePublisher
- agents.ts
- notifications.ts
- covered-alert/observe.ts
- attested-description-history.ts
- refresh-issue-state.cjs
- cms-handoff/capture.ts
- classify-marked-commits.ts
- pre-push-boundary.ts
- observe-prs.ts
- owner-merged-stopped.ts
- ticket-stage-runner.ts
- jira-attempts.ts
- delivery-repairs.ts
- failed-check-execution.ts
- time-scope.ts
- coordination.ts
- scheduler.ts
- delivery-retry.ts
- sanitize
- dependency-bots/adopt.ts
- brain/brain-maintenance.ts
- writerSuccessor
- HistoryRefusal
- prewriter.ts
- scheduled-work.ts
- trial-comment.ts
- offices.ts
- run.ts
- create-candidate.ts
- continue-ownership-read.ts
- recover-metadata-park.ts
- project-graphql.ts
- features.ts
- metadata-admission.ts
- run-accounting.ts
- read-only-stop.ts
- EffectIntent
- retire-backlogged.ts
- vendor-issue-operator.ts
- refresh.cjs
- readBoundedNoFollowSync
- identity-runtime.ts
- features/commands.ts
- routing.ts
- service-health.ts
- quota-writer-attribution.ts
- resolve-recipient.ts
- daily-cto.ts
- readiness/failed-check-diagnosis.ts
- state-parts.ts
- handsOff
- failed-native-files.ts
- route-activation.ts
- request-contract.ts
- SessionBridge
- .emit
- snapshot-stores.ts
- helperTelemetry
- telemetry.ts
- recorded-gh-command.ts
- deploy-command.ts
- ref_zod
- contracts/failed-check-diagnosis.ts
- telemetry/report.ts
- on-merge-sync.cjs
- QuestionNotifications
- merge-wiki-sync.cjs
- restoreInPlace
- detail-html.cjs
- SoundPlayer
- unit-test-scope.mjs
- observe-github-merges.ts
- sign-in-unpark.ts
- conversations/conversations.ts
- workKey
- audit-plan-candidates.cjs
- publish-pr.ts
- rate-limit-samples.ts
- pnpm-age-violation.ts
- handover-cms.ts
- restart-writer.ts
- cx
- release-marker-policy.ts
- session-context-client.ts
- delivery-ownership.ts
- wait-idle.ts
- it-specialist.ts
- session-bridge.ts
- maintenance/maintenance.ts
- Offices
- cost-ledger.ts
- archive-plan.cjs
- judge-resumes.ts
- Store
- QuestionStepper.tsx
- session-context-file.ts
- history-budget.ts
- blocker-followups.ts
- MaintenanceRun
- harness-baseline.ts
- stage-result-schema.ts
- observeAutomaticReturn
- poll-timings.ts
- pr-observation-graphql.ts
- routing.cjs
- compare-handoffs.ts
- plans.cjs
- CommandFailure
- workflow-log/capture.ts
- session-context-file.ts
- retry-publication.ts
- deploy.ts
- session-scope.ts
- owned-artifact.ts
- remove-candidate.ts
- source-review-boundary.ts
- supplemental-assignment.ts
- it-request.ts
- failed-native-archive.ts
- publish-refresh.cjs
- github-delivery.ts
- wiki-check.ts
- scan.ts
- accept-stage-result.ts
- original-cache.ts
- Lesson
- reconcile-merges.cjs
- provider-evidence.ts
- reconcile-ci-diagnosis.ts
- DeploymentFence
- incident-command.ts
- work.ts
- delivery-scratch.ts
- publisher-wait.ts
- retired-links.cjs
- local-history.ts
- redact-evidence.ts
- RecoveryReadEvidence
- verified-ci-retry.ts
- accessibility-sources.ts
- wiki-graph.cjs
- validate_pr_body.cjs
- extract-worker.mjs
- schema-refusal.ts
- extract-worker.mjs
- useOfficePreferences.ts
- packed-consumer-pnpm.ts
- plan-competition.ts
- qa-plan-retry.ts
- slack-supersession.ts
- common.cjs
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts
- bare-value.ts
- call-ledger.ts
- ref_node_child_process
- write-credential-scope.ts
- reuse-quality.mjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 819 edges
2. `TicketJob` - 513 edges
3. `digest()` - 477 edges
4. `GitHubDelivery` - 275 edges
5. `command()` - 215 edges
6. `holdReason()` - 214 edges
7. `currentAssignment()` - 214 edges
8. `workKey()` - 176 edges
9. `OfficeSnapshot` - 168 edges
10. `StageResult` - 167 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Finding` --calls--> `workKey()`  [EXTRACTED]
  server/incidents/action-facts.ts → src/contracts/work.ts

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
- 3-file cycle: `server/delivery/readiness/major-upgrades/evidence.ts -> server/delivery/readiness/major-upgrades/supplemental-evidence.ts -> server/delivery/readiness/major-upgrades/review-correction.ts -> server/delivery/readiness/major-upgrades/evidence.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (215 total, 9 thin omitted)

### Community 0 - "process.ts"
Cohesion: 0.03
Nodes (50): [id, job, ...extra], project, DirectoryConnection, assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence() (+42 more)

### Community 1 - "publish-metadata.ts"
Cohesion: 0.16
Nodes (35): CLOSING_LINK_QUERY, queueCorrectedMetadata(), readCorrection(), selection, sha, unpublished(), verifyCorrection(), correctionPush() (+27 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.03
Nodes (107): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown (+99 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (121): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+113 more)

### Community 4 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (30): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+22 more)

### Community 5 - "write-boundary.ts"
Cohesion: 0.10
Nodes (35): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential (+27 more)

### Community 6 - "copy.ts"
Cohesion: 0.14
Nodes (21): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+13 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (113): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+105 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.04
Nodes (132): matchingAdoptionDelivery(), writerOutbox(), coveredAdoption(), jiraQueueProgress(), compareDeliveryJobs(), DeliveryProgress, deliveryRoles, JiraQueueProgress (+124 more)

### Community 9 - "azure.ts"
Cohesion: 0.07
Nodes (49): az(), buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+41 more)

### Community 10 - "decide-review.ts"
Cohesion: 0.05
Nodes (109): pendingQuotaBaseRecovery(), reviewedImplementer(), assertRecoveredImplementationApproach(), quotaWriterReview(), verifyQuotaWriterReview(), byteDigest(), pathWithin(), readReviewBytes() (+101 more)

### Community 11 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 12 - "metered-runner.ts"
Cohesion: 0.08
Nodes (45): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+37 more)

### Community 13 - "http/commands.ts"
Cohesion: 0.04
Nodes (88): bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMarkerReview(), resumeSwitch(), close(), config, itSpecialist (+80 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (89): admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup() (+81 more)

### Community 15 - "retrospective-subject.ts"
Cohesion: 0.05
Nodes (69): brainMaintenance(), PUBLICATION_EVIDENCE, BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap() (+61 more)

### Community 16 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 17 - "workflow-audit/audit.ts"
Cohesion: 0.17
Nodes (20): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+12 more)

### Community 18 - ".getEffect"
Cohesion: 0.07
Nodes (75): hasLaneEffect(), readBackLegacyLane(), Route, assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold, CheckoutSource (+67 more)

### Community 19 - "security.ts"
Cohesion: 0.06
Nodes (46): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+38 more)

### Community 20 - "App.tsx"
Cohesion: 0.04
Nodes (78): createConversationDrafts(), outboxSummary(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), keyOf() (+70 more)

### Community 21 - ".transaction"
Cohesion: 0.13
Nodes (20): featureById(), mutation(), discoveryPrompt(), planPrompt(), assertEnrollable(), Link, linkFeature(), planningContext() (+12 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.03
Nodes (118): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), displayDescendant(), inHistoryOf() (+110 more)

### Community 23 - "index.tsx"
Cohesion: 0.04
Nodes (121): TeamView, lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), apply(), review(), reconcile() (+113 more)

### Community 24 - ".save"
Cohesion: 0.07
Nodes (71): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), resolveBlockedTransition() (+63 more)

### Community 25 - "deploy-plan.ts"
Cohesion: 0.12
Nodes (36): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+28 more)

### Community 26 - "jiraBinding"
Cohesion: 0.05
Nodes (79): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+71 more)

### Community 27 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (64): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+56 more)

### Community 28 - ".save"
Cohesion: 0.05
Nodes (72): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant() (+64 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (55): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, deployLockPath(), approvedReview(), approvedTargets(), checked(), digest (+47 more)

### Community 30 - "incidents.ts"
Cohesion: 0.06
Nodes (58): planningRejection(), ActionFact, ActionStores, currentContract(), Finding, finding(), readback, Source (+50 more)

### Community 31 - "vendor-issue.ts"
Cohesion: 0.11
Nodes (24): PublicationReceipt, GitHubIssuePublisher, hasIssueBody(), number(), same(), closingPull(), assignProducedIssue(), candidateOwner() (+16 more)

### Community 32 - "shared.ts"
Cohesion: 0.05
Nodes (77): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth() (+69 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.11
Nodes (60): canonical(), displayBySubject(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), admitCheckpointResume(), admitResume(), ResumeAdmission (+52 more)

### Community 34 - "tracking-issue.ts"
Cohesion: 0.05
Nodes (73): coveredIssueReadback(), closure(), comment(), coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle() (+65 more)

### Community 35 - "digest"
Cohesion: 0.06
Nodes (99): assertQuotaEffectsSettled(), namedRepairIds(), DeliveryAuthorityInput, requireDeliveryAuthority(), accounting, DeliverySubject, nonDelivery, originalReads (+91 more)

### Community 36 - "trial-pr-edit.ts"
Cohesion: 0.11
Nodes (36): bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive, Revision (+28 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (71): project, [projectId, jobId, ...extra], assessmentSubject(), privateInventory(), projectData(), backupDependencies(), record(), RecoveryDependency (+63 more)

### Community 38 - "knowledge.ts"
Cohesion: 0.04
Nodes (122): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+114 more)

### Community 39 - "projects.ts"
Cohesion: 0.06
Nodes (63): AlertContext, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped() (+55 more)

### Community 40 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (40): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), dispatchExposure(), prepareExposure(), assignmentLookups, CODEX_DEFAULTS, CODEX_EFFORTS, ModelRoute (+32 more)

### Community 41 - "investigations/ledger.ts"
Cohesion: 0.12
Nodes (35): acceptedCompletionResolution(), APPROVED_REFUSAL, investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+27 more)

### Community 42 - "assignment-prompt.ts"
Cohesion: 0.11
Nodes (23): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+15 more)

### Community 43 - "GitHubDelivery"
Cohesion: 0.05
Nodes (76): closeoutReceipt(), GitHubDelivery, blockedBoardId(), boardPreflightCandidate(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership (+68 more)

### Community 44 - "stopped-record.ts"
Cohesion: 0.06
Nodes (74): attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), displayFailure(), expectedWait(), StopFacts, FailedMailCheck (+66 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (59): automaticPickupStatus(), createFeature(), featureEffectGate(), bindFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+51 more)

### Community 46 - "original-git.ts"
Cohesion: 0.17
Nodes (26): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), fetchMissingTips(), Git (+18 more)

### Community 47 - "metadata-context.ts"
Cohesion: 0.17
Nodes (21): attestedPredecessor(), correctionHeads(), published(), validCorrectionHistory(), bindMetadata(), metadataAdmissionRefusal(), settledEarlierMetadataRepair(), dispatchedMetadataEffect() (+13 more)

### Community 48 - "cx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (83): initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+75 more)

### Community 50 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (99): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), metadataParkAction(), ADOPTION_STALLED_MS, backlogPromotionActionFields() (+91 more)

### Community 51 - "delivery-task.ts"
Cohesion: 0.14
Nodes (21): scratchInstructions(), APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DeliveryTaskInput, Execute, readSuppliedInstructions(), SUPPLIED_INSTRUCTIONS_LIMIT (+13 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "JiraIssuePublisher"
Cohesion: 0.15
Nodes (8): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription(), FeatureManifestItem, FeatureOperation

### Community 54 - "agents.ts"
Cohesion: 0.04
Nodes (98): ConversationResultSchema, followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT, PickupSchema (+90 more)

### Community 55 - "notifications.ts"
Cohesion: 0.08
Nodes (34): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+26 more)

### Community 56 - "covered-alert/observe.ts"
Cohesion: 0.23
Nodes (20): coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), observeCoveredAlert(), observeOriginal(), assertOriginalClaims(), originalClaimEvidence(), originalWorkers() (+12 more)

### Community 57 - "attested-description-history.ts"
Cohesion: 0.16
Nodes (24): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), Binding, matchesBoundDescription() (+16 more)

### Community 58 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.04
Nodes (92): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+84 more)

### Community 60 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (34): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+26 more)

### Community 61 - "pre-push-boundary.ts"
Cohesion: 0.21
Nodes (12): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+4 more)

### Community 62 - "observe-prs.ts"
Cohesion: 0.06
Nodes (97): restartStoppedWriters(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), deliveryHumanHeld(), majorBranch(), botAccount() (+89 more)

### Community 63 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (21): harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible(), ownerMerged() (+13 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (90): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+82 more)

### Community 65 - "jira-attempts.ts"
Cohesion: 0.20
Nodes (12): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, unresolvedAttempts() (+4 more)

### Community 66 - "delivery-repairs.ts"
Cohesion: 0.04
Nodes (102): readQuotaCandidate(), quotaLinkedPR(), CheckoutMismatch, Classification, readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE (+94 more)

### Community 67 - "failed-check-execution.ts"
Cohesion: 0.15
Nodes (19): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+11 more)

### Community 68 - "time-scope.ts"
Cohesion: 0.13
Nodes (29): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+21 more)

### Community 69 - "coordination.ts"
Cohesion: 0.06
Nodes (74): reconcileNoticeConfirmations(), pendingCoveredBinding(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+66 more)

### Community 70 - "scheduler.ts"
Cohesion: 0.08
Nodes (22): Clock, OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+14 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.05
Nodes (84): failedLookup(), stopInstruction(), Stopped, stoppedDeliveryTitle(), ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision() (+76 more)

### Community 72 - "sanitize"
Cohesion: 0.07
Nodes (87): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+79 more)

### Community 73 - "dependency-bots/adopt.ts"
Cohesion: 0.04
Nodes (127): material(), reservationOutbox(), WRITER_STAGES, inheritedOverrides, inspectionEnv, inspectionOverrides(), failedTargetRun(), failing (+119 more)

### Community 74 - "brain/brain-maintenance.ts"
Cohesion: 0.15
Nodes (14): BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES, neverStarted() (+6 more)

### Community 75 - "writerSuccessor"
Cohesion: 0.17
Nodes (14): GitHubOperations, writerRefused(), writerSuccessor(), closeNativeRefresh(), fingerprint(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly() (+6 more)

### Community 76 - "HistoryRefusal"
Cohesion: 0.24
Nodes (17): HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget(), historyOid(), historyProject(), pinHistory(), readFixedAlert() (+9 more)

### Community 77 - "prewriter.ts"
Cohesion: 0.21
Nodes (12): HistorySource, CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions() (+4 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (43): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest() (+35 more)

### Community 79 - "trial-comment.ts"
Cohesion: 0.09
Nodes (55): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+47 more)

### Community 80 - "offices.ts"
Cohesion: 0.11
Nodes (42): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), currentApproval(), featureGate(), predecessorComplete(), reserveReplacement() (+34 more)

### Community 81 - "run.ts"
Cohesion: 0.12
Nodes (27): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, effectEvidenceRef(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, workerEvidenceRef(), INVOCATION_SOURCE_REFS (+19 more)

### Community 82 - "create-candidate.ts"
Cohesion: 0.22
Nodes (14): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies(), major() (+6 more)

### Community 83 - "continue-ownership-read.ts"
Cohesion: 0.11
Nodes (26): itChatPrompt(), OwnershipRead, Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists() (+18 more)

### Community 84 - "recover-metadata-park.ts"
Cohesion: 0.11
Nodes (36): metadataCarriedAdvisoryIds(), ownedBefore(), reviewAdvisoryIds(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId() (+28 more)

### Community 85 - "project-graphql.ts"
Cohesion: 0.05
Nodes (109): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+101 more)

### Community 86 - "features.ts"
Cohesion: 0.06
Nodes (63): approveFeature(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document(), featureRoot() (+55 more)

### Community 87 - "metadata-admission.ts"
Cohesion: 0.23
Nodes (19): attestedMetadataAdvisories(), isAttestedMetadataFinding(), openAdvisory(), retainsMetadataAdvisories(), assertAttestedSelection(), currentAttestedRecheck(), admitPRMetadata(), evaluatePRMetadata() (+11 more)

### Community 88 - "run-accounting.ts"
Cohesion: 0.11
Nodes (29): BoundedRead, done(), readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader (+21 more)

### Community 89 - "read-only-stop.ts"
Cohesion: 0.08
Nodes (40): nextAttemptAt(), classifyStop(), finishedSubjectResolution(), officeRefusedQA(), consecutiveReadOnlyStops(), readOnlyFailure(), readOnlyStop(), readOnlyStopReason() (+32 more)

### Community 90 - "EffectIntent"
Cohesion: 0.11
Nodes (32): CommentReceipt, botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch() (+24 more)

### Community 91 - "retire-backlogged.ts"
Cohesion: 0.09
Nodes (46): initialBacklog(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout() (+38 more)

### Community 92 - "vendor-issue-operator.ts"
Cohesion: 0.21
Nodes (15): hasMarker(), IncompleteIssueInventory, invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object() (+7 more)

### Community 93 - "refresh.cjs"
Cohesion: 0.24
Nodes (13): writeDetailHtml(), changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { appendFileSync, readFileSync }, { execFileSync } (+5 more)

### Community 94 - "readBoundedNoFollowSync"
Cohesion: 0.11
Nodes (20): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+12 more)

### Community 95 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (22): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+14 more)

### Community 96 - "features/commands.ts"
Cohesion: 0.14
Nodes (40): commandFeature(), reviewQuestions(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption() (+32 more)

### Community 97 - "routing.ts"
Cohesion: 0.08
Nodes (34): LOCAL_BINDINGS, validModelSetting(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey() (+26 more)

### Community 98 - "service-health.ts"
Cohesion: 0.11
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+14 more)

### Community 99 - "quota-writer-attribution.ts"
Cohesion: 0.14
Nodes (22): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+14 more)

### Community 100 - "resolve-recipient.ts"
Cohesion: 0.16
Nodes (15): DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search, searchIds() (+7 more)

### Community 101 - "daily-cto.ts"
Cohesion: 0.06
Nodes (52): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts (+44 more)

### Community 102 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.23
Nodes (14): commitStatusFailed(), completedCheckFailed(), safeName(), selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck(), read() (+6 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 104 - "handsOff"
Cohesion: 0.05
Nodes (111): refreshBacklogPromotionOutbox(), currentCheckoutOwner(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker() (+103 more)

### Community 105 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (19): author, card, checkout, comment, commit, failure, final, initial (+11 more)

### Community 106 - "route-activation.ts"
Cohesion: 0.07
Nodes (65): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+57 more)

### Community 107 - "request-contract.ts"
Cohesion: 0.20
Nodes (13): contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats(), assertStrictOutputSchema() (+5 more)

### Community 108 - "SessionBridge"
Cohesion: 0.21
Nodes (8): scanSessions(), SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained()

### Community 109 - ".emit"
Cohesion: 0.03
Nodes (97): currentOutbox(), BacklogPromotionAction, WriterReads, ChangeReader, description(), pendingDeliveryChange(), PendingIntent, Row (+89 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "helperTelemetry"
Cohesion: 0.24
Nodes (6): helperTelemetry(), checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, startMeasurement(), WorkOutcome

### Community 112 - "telemetry.ts"
Cohesion: 0.09
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+19 more)

### Community 113 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.08
Nodes (48): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+40 more)

### Community 115 - "ref_zod"
Cohesion: 0.08
Nodes (31): commit, comparison, sha, BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema (+23 more)

### Community 116 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.53
Nodes (7): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail(), failedCheckLink()

### Community 117 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 118 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 122 - "detail-html.cjs"
Cohesion: 0.25
Nodes (5): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), createDetailIndex()

### Community 124 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "sign-in-unpark.ts"
Cohesion: 0.17
Nodes (19): MAX_SIGN_IN_UNPARKS, waitingStep(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages() (+11 more)

### Community 127 - "conversations/conversations.ts"
Cohesion: 0.05
Nodes (62): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+54 more)

### Community 128 - "workKey"
Cohesion: 0.04
Nodes (120): clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), hasOrdinaryLaneWrite(), actionInventory(), NativeAction (+112 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "publish-pr.ts"
Cohesion: 0.10
Nodes (32): retryRead(), publicationClosingQuery, publishedClosingIssues(), createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict, publicationRefs(), pullRequestObservation() (+24 more)

### Community 131 - "rate-limit-samples.ts"
Cohesion: 0.10
Nodes (15): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AuthenticationCounters, QuotaGovernor (+7 more)

### Community 132 - "pnpm-age-violation.ts"
Cohesion: 0.23
Nodes (15): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+7 more)

### Community 133 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 134 - "restart-writer.ts"
Cohesion: 0.09
Nodes (46): quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts(), requireAssignedCandidate() (+38 more)

### Community 135 - "cx"
Cohesion: 0.09
Nodes (44): args, build, buildDisplay, confirmed, TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable() (+36 more)

### Community 136 - "release-marker-policy.ts"
Cohesion: 0.21
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, ANALYZER_FILTERS_COMMITS (+3 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.10
Nodes (22): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), InventoryScan, ContextThread, contextThread() (+14 more)

### Community 138 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 139 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 140 - "it-specialist.ts"
Cohesion: 0.13
Nodes (22): replacedReadback(), providerFailure(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), recoveryHeld() (+14 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.12
Nodes (24): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+16 more)

### Community 142 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (41): qualify(), maintenancePolicies(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+33 more)

### Community 143 - "Offices"
Cohesion: 0.14
Nodes (7): connectInitiative(), CommittedBrain, hasUnsavedOfficeMirror(), proposeOfficeLessons(), deliveryTeamQueue(), Offices, presentDeliveryJob()

### Community 144 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+16 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "judge-resumes.ts"
Cohesion: 0.09
Nodes (38): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+30 more)

### Community 147 - "Store"
Cohesion: 0.02
Nodes (241): recoverCTOInput(), outputs, assessmentDomain, assessOriginal(), privatePath(), hash, payload, row (+233 more)

### Community 148 - "QuestionStepper.tsx"
Cohesion: 0.12
Nodes (28): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, FeatureRoundAuthor, OutboxQuestionRound(), send() (+20 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "history-budget.ts"
Cohesion: 0.12
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+8 more)

### Community 151 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+47 more)

### Community 152 - "MaintenanceRun"
Cohesion: 0.04
Nodes (112): ProducedIssue, checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), captureFollowUpFailure(), missingFollowUpReport(), originalFollowUp(), check() (+104 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 154 - "stage-result-schema.ts"
Cohesion: 0.06
Nodes (44): PrerequisitesSchema, declaredReviewInputSchema, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested (+36 more)

### Community 155 - "observeAutomaticReturn"
Cohesion: 1.00
Nodes (4): observeAutomaticReturn(), recheck(), recordMove(), stopOnMove()

### Community 156 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (54): timeout, ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns() (+46 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "CommandFailure"
Cohesion: 0.09
Nodes (32): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+24 more)

### Community 163 - "workflow-log/capture.ts"
Cohesion: 0.09
Nodes (31): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory (+23 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.17
Nodes (18): packContextFailure(), PackedContextFailure, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline (+10 more)

### Community 167 - "retry-publication.ts"
Cohesion: 0.17
Nodes (11): Attempt, commit, date, files, id, pull, ref, refresh (+3 more)

### Community 168 - "deploy.ts"
Cohesion: 0.06
Nodes (80): Body, DeploymentFenceState, fenceTokenDigest(), ActiveRelease, StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT (+72 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), recordLink(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation (+9 more)

### Community 172 - "owned-artifact.ts"
Cohesion: 0.10
Nodes (25): isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), read(), auditGhOptions, ghConfigIsCurrent() (+17 more)

### Community 173 - "remove-candidate.ts"
Cohesion: 0.21
Nodes (20): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+12 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 175 - "supplemental-assignment.ts"
Cohesion: 0.04
Nodes (156): HarnessControl, withHarnessWork(), openJobOwner(), shown(), assertAutomationEffects(), automationEffectsRefusal(), UnresolvedAutomationWrites, routeAutomationMerge() (+148 more)

### Community 176 - "it-request.ts"
Cohesion: 0.18
Nodes (31): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+23 more)

### Community 177 - "failed-native-archive.ts"
Cohesion: 0.23
Nodes (13): checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold, inventory(), priorCase(), requireArchive() (+5 more)

### Community 180 - "publish-refresh.cjs"
Cohesion: 0.20
Nodes (8): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), readRefreshPR(), mergeCheckState(), required

### Community 181 - "github-delivery.ts"
Cohesion: 0.03
Nodes (196): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+188 more)

### Community 182 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 184 - "scan.ts"
Cohesion: 0.05
Nodes (91): checkProvenance(), carry(), Source, workResults(), safeOrigin(), Checks, ChecksForHead, labels (+83 more)

### Community 185 - "accept-stage-result.ts"
Cohesion: 0.03
Nodes (135): currentBoundWorker(), readBoundRecovery(), readBoundResult(), unchangedSinceAccepted(), findingsBlock(), OPEN_FINDINGS_STOP, withoutReviewAdvisories(), draftNoteIds() (+127 more)

### Community 186 - "original-cache.ts"
Cohesion: 0.21
Nodes (11): Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd(), validExtraFields() (+3 more)

### Community 187 - "Lesson"
Cohesion: 0.06
Nodes (69): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), coverageGuidance(), coverageInputs() (+61 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 191 - "reconcile-ci-diagnosis.ts"
Cohesion: 0.09
Nodes (48): AttestedCloseoutWait, harnessCloseout(), verifyMergeActions(), verifiedSuccessorForCloseout(), runHarnessStage(), harnessStageResult(), receipt(), Check (+40 more)

### Community 199 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 200 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 201 - "work.ts"
Cohesion: 0.11
Nodes (23): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+15 more)

### Community 202 - "delivery-scratch.ts"
Cohesion: 0.25
Nodes (14): cleanOne(), cleanupDeliveryScratch(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry (+6 more)

### Community 203 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 207 - "local-history.ts"
Cohesion: 0.19
Nodes (19): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+11 more)

### Community 208 - "redact-evidence.ts"
Cohesion: 0.09
Nodes (27): ancestry, deferred, nodeCases(), observedCases(), pass, plan, position, success (+19 more)

### Community 210 - "verified-ci-retry.ts"
Cohesion: 0.15
Nodes (20): shaPattern, assertQualitySourceBound(), Binding, entry, inventory, qualityBytes(), qualityScriptEvidence(), Read (+12 more)

### Community 211 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (94): original(), BaselineClaim, actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding() (+86 more)

### Community 212 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 216 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 221 - "useOfficePreferences.ts"
Cohesion: 0.08
Nodes (22): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+14 more)

### Community 225 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 228 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 235 - "bare-value.ts"
Cohesion: 0.11
Nodes (35): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+27 more)

### Community 239 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 243 - "ref_node_child_process"
Cohesion: 0.12
Nodes (12): file, folder, logs, root, { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody() (+4 more)

### Community 247 - "write-credential-scope.ts"
Cohesion: 0.26
Nodes (11): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+3 more)

### Community 250 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `process.ts`, `publish-metadata.ts`, `weekly-rollup.ts`, `write-boundary.ts`, `copy.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `azure.ts`, `decide-review.ts`, `http/commands.ts`, `metadata-recheck-cards.ts`, `retrospective-subject.ts`, `promotion-pr.ts`, `workflow-audit/audit.ts`, `.getEffect`, `.transaction`, `incidents/routes.ts`, `.save`, `jiraBinding`, `resume-arrivals.ts`, `.save`, `incidents.ts`, `vendor-issue.ts`, `shared.ts`, `ref_node_crypto`, `tracking-issue.ts`, `digest`, `trial-pr-edit.ts`, `ref_node_sqlite`, `knowledge.ts`, `worker-runtime.ts`, `investigations/ledger.ts`, `assignment-prompt.ts`, `GitHubDelivery`, `stopped-record.ts`, `scheduled-captures.ts`, `metadata-context.ts`, `cx`, `admit-improvement.ts`, `OfficeSnapshot`, `delivery-task.ts`, `agents.ts`, `notifications.ts`, `covered-alert/observe.ts`, `attested-description-history.ts`, `cms-handoff/capture.ts`, `classify-marked-commits.ts`, `observe-prs.ts`, `owner-merged-stopped.ts`, `ticket-stage-runner.ts`, `jira-attempts.ts`, `delivery-repairs.ts`, `time-scope.ts`, `coordination.ts`, `scheduler.ts`, `delivery-retry.ts`, `sanitize`, `dependency-bots/adopt.ts`, `brain/brain-maintenance.ts`, `writerSuccessor`, `HistoryRefusal`, `prewriter.ts`, `scheduled-work.ts`, `trial-comment.ts`, `offices.ts`, `run.ts`, `create-candidate.ts`, `continue-ownership-read.ts`, `recover-metadata-park.ts`, `project-graphql.ts`, `features.ts`, `metadata-admission.ts`, `run-accounting.ts`, `read-only-stop.ts`, `EffectIntent`, `retire-backlogged.ts`, `identity-runtime.ts`, `features/commands.ts`, `routing.ts`, `daily-cto.ts`, `state-parts.ts`, `handsOff`, `route-activation.ts`, `request-contract.ts`, `SessionBridge`, `.emit`, `helperTelemetry`, `ref_zod`, `QuestionNotifications`, `observe-github-merges.ts`, `sign-in-unpark.ts`, `conversations/conversations.ts`, `workKey`, `publish-pr.ts`, `restart-writer.ts`, `it-specialist.ts`, `session-bridge.ts`, `maintenance/maintenance.ts`, `Offices`, `cost-ledger.ts`, `judge-resumes.ts`, `blocker-followups.ts`, `MaintenanceRun`, `poll-timings.ts`, `pr-observation-graphql.ts`, `deploy.ts`, `owned-artifact.ts`, `remove-candidate.ts`, `source-review-boundary.ts`, `supplemental-assignment.ts`, `it-request.ts`, `failed-native-archive.ts`, `github-delivery.ts`, `accept-stage-result.ts`, `Lesson`, `reconcile-ci-diagnosis.ts`, `delivery-scratch.ts`, `redact-evidence.ts`, `accessibility-sources.ts`, `write-credential-scope.ts`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `process.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03456180567801093 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `workKey`, `publish-metadata.ts`, `publish-pr.ts`, `restart-writer.ts`, `copy.ts`, `release-marker-policy.ts`, `run-retrospective.ts`, `decide-review.ts`, `it-specialist.ts`, `metadata-recheck-cards.ts`, `maintenance/maintenance.ts`, `workflow-audit/audit.ts`, `.getEffect`, `Store`, `MaintenanceRun`, `tracking-issue.ts`, `trial-pr-edit.ts`, `ref_node_sqlite`, `knowledge.ts`, `worker-runtime.ts`, `GitHubDelivery`, `owned-artifact.ts`, `supplemental-assignment.ts`, `metadata-context.ts`, `failed-native-archive.ts`, `OfficeSnapshot`, `github-delivery.ts`, `wiki-check.ts`, `covered-alert/observe.ts`, `accept-stage-result.ts`, `attested-description-history.ts`, `Lesson`, `cms-handoff/capture.ts`, `observe-prs.ts`, `reconcile-ci-diagnosis.ts`, `delivery-repairs.ts`, `sanitize`, `dependency-bots/adopt.ts`, `scheduled-work.ts`, `create-candidate.ts`, `continue-ownership-read.ts`, `recover-metadata-park.ts`, `project-graphql.ts`, `accessibility-sources.ts`, `metadata-admission.ts`, `EffectIntent`, `retire-backlogged.ts`, `quota-writer-attribution.ts`, `failed-native-files.ts`, `.emit`, `conversations/conversations.ts`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.031053548435961524 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `Store` to `workKey`, `publish-metadata.ts`, `publish-pr.ts`, `officeTime`, `restart-writer.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `decide-review.ts`, `recovery-read-scope.ts`, `metered-runner.ts`, `metadata-recheck-cards.ts`, `retrospective-subject.ts`, `workflow-audit/audit.ts`, `.getEffect`, `App.tsx`, `index.tsx`, `MaintenanceRun`, `incidents.ts`, `shared.ts`, `ref_node_crypto`, `tracking-issue.ts`, `digest`, `worker-runtime.ts`, `GitHubDelivery`, `stopped-record.ts`, `remove-candidate.ts`, `scheduled-captures.ts`, `supplemental-assignment.ts`, `metadata-context.ts`, `OfficeSnapshot`, `delivery-task.ts`, `github-delivery.ts`, `agents.ts`, `covered-alert/observe.ts`, `accept-stage-result.ts`, `attested-description-history.ts`, `scan.ts`, `observe-prs.ts`, `reconcile-ci-diagnosis.ts`, `owner-merged-stopped.ts`, `delivery-repairs.ts`, `coordination.ts`, `scheduler.ts`, `delivery-retry.ts`, `sanitize`, `dependency-bots/adopt.ts`, `delivery-scratch.ts`, `work.ts`, `prewriter.ts`, `scheduled-work.ts`, `trial-comment.ts`, `create-candidate.ts`, `verified-ci-retry.ts`, `recover-metadata-park.ts`, `project-graphql.ts`, `metadata-admission.ts`, `retire-backlogged.ts`, `plan-competition.ts`, `routing.ts`, `daily-cto.ts`, `readiness/failed-check-diagnosis.ts`, `handsOff`, `.emit`, `contracts/failed-check-diagnosis.ts`, `observe-github-merges.ts`, `sign-in-unpark.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05756671772958155 - nodes in this community are weakly interconnected._
- **Should `weekly-rollup.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._