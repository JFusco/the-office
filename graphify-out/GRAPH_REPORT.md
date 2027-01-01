# Graph Report - the-office  (2027-01-01)

## Corpus Check
- 2097 files · ~974,806 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11647 nodes · 56304 edges · 231 communities (223 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1578 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7cbcd62e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ticket-evidence.ts
- digest
- MapView.tsx
- officeTime
- weekly-rollup.ts
- .getEffect
- http/commands.ts
- run-retrospective.ts
- resume-arrivals.ts
- provider-observation.ts
- decide-review.ts
- recovery-read-scope.ts
- call-scope.ts
- index.ts
- assertDeliveryMayMutate
- retrospective-subject.ts
- promotion-pr.ts
- Outbox.tsx
- activeEffectId
- credential-spans.ts
- App.tsx
- scheduled-features.ts
- incidents/routes.ts
- index.tsx
- .emit
- release-manifest.ts
- Ticket
- redactEvidence
- .save
- review-dependencies.ts
- incidents.ts
- EffectIntent
- OrgChart.tsx
- resume-arrivals.ts
- effect.ts
- delivery-authority.ts
- trial-pr-edit.ts
- ref_node_sqlite
- knowledge.ts
- ref_zod
- knowledge/routes.ts
- investigations/ledger.ts
- assignment-prompt.ts
- GitHubDelivery
- stopped-record.ts
- scheduled-captures.ts
- original-git.ts
- supplemental-assignment.ts
- cx
- admit-improvement.ts
- engine.ts
- constellation-runtime.ts
- credential-spans.ts
- jira-azure/issue-publication.ts
- agents.ts
- notifications.ts
- covered-alert/observe.ts
- prompts/ticket-history.ts
- refresh-issue-state.cjs
- cms-handoff/capture.ts
- indeterminate
- record-push.ts
- bot-redo/reconcile.ts
- owner-merged-stopped.ts
- ticket-stage-runner.ts
- display-check.ts
- marker-correction.ts
- repair.ts
- time-scope.ts
- coordination.ts
- scheduler.ts
- unsettledEffects
- Role
- observe-reservations.ts
- delivery-progress.ts
- outbox.ts
- app-config.ts
- ITDeskBlockers.tsx
- scheduled-work.ts
- trial-comment.ts
- .transaction
- vendor-readback-action.ts
- project-bindings.ts
- scheduled-ownership-read.ts
- metadata-park-words.ts
- project-graphql.ts
- process.ts
- architecture/audit.ts
- run-accounting.ts
- read-only-stop.ts
- pr-metadata.ts
- planning-reroute.ts
- writer-admission.ts
- publish-refresh.cjs
- source-scan-archive.ts
- installation-token.ts
- features/commands.ts
- worker-runtime.ts
- service-health.ts
- quota-writer-attribution.ts
- observe-prs.ts
- daily-cto.ts
- cms-source-coverage.ts
- state-parts.ts
- backlog-promotion.ts
- failed-native-archive.ts
- route-activation.ts
- readBoundedNoFollowSync
- SessionBridge
- assignment-poll.ts
- snapshot-stores.ts
- link-draft-issue.ts
- telemetry.ts
- recorded-gh-command.ts
- deploy-command.ts
- retired-completion.ts
- close-office-improvement.ts
- telemetry/report.ts
- on-merge-sync.cjs
- delivery-evidence.ts
- merge-wiki-sync.cjs
- restoreInPlace
- detail-html.cjs
- jira-azure/workflow.ts
- failed-invocation.ts
- observe-github-merges.ts
- sign-in-unpark.ts
- sanitize
- board-preflight.ts
- audit-plan-candidates.cjs
- github-readiness.ts
- github-calls.ts
- historical-follow-up.ts
- control-store.ts
- writer-recovery-view.ts
- TelemetryPanel.tsx
- release-marker-policy.ts
- session-context-client.ts
- module-facts.ts
- launch-profile.ts
- shared.ts
- session-bridge.ts
- maintenance/maintenance.ts
- offices.ts
- cost-ledger.ts
- archive-plan.cjs
- judge-resumes.ts
- holdReason
- features.ts
- session-context-file.ts
- checkout-status.ts
- blocker-followups.ts
- follow-up-tools.ts
- harness-baseline.ts
- stage-result-schema.ts
- validation-recheck.ts
- poll-timings.ts
- github.ts
- routing.cjs
- compare-handoffs.ts
- json-layers.ts
- plans.cjs
- spawn-command.ts
- workflow-log/capture.ts
- session-context-file.ts
- security.ts
- interrupted-work-recovery.ts
- retry-publication.ts
- deploy.ts
- HistoryBudget
- bare-value.ts
- session-scope.ts
- Store
- remove-candidate.ts
- source-review-boundary.ts
- readArtifact
- it-request.ts
- scan.ts
- codex-rollout.ts
- OfficeConfigView.tsx
- server/cli.ts
- github-delivery.ts
- edit-packet.ts
- transport.ts
- work-results.ts
- github-check-selection.ts
- excerpts.ts
- observed.ts
- reconcile-merges.cjs
- workflow-audit/audit.ts
- release-unpark.ts
- reconcile-ci-diagnosis.ts
- seeded-office-lessons.ts
- validate_wiki_pr_body.cjs
- windowFor
- upstream-window.ts
- run-evidence.ts
- run-usage.ts
- session-snapshot-cleanup.ts
- DeploymentFence
- discovery-prompts.ts
- work.ts
- delivery-scratch.ts
- projects.ts
- bounded-session-refresh.ts
- retired-links.cjs
- evidence-text.ts
- HistoryRefusal
- resume-control.ts
- RecoveryReadEvidence
- verified-ci-retry.ts
- accessibility-sources.ts
- wiki-graph.cjs
- validate_pr_body.cjs
- extract-worker.mjs
- extract-worker.mjs
- useOfficePreferences.ts
- ref_node_crypto
- qa-plan-retry.ts
- slack-supersession.ts
- common.cjs
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts
- bareSpans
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
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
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

## Communities (231 total, 8 thin omitted)

### Community 0 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (31): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+23 more)

### Community 1 - "digest"
Cohesion: 0.04
Nodes (150): runHarnessStage(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt() (+142 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.06
Nodes (70): KnowledgeNode, FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments() (+62 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (103): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+95 more)

### Community 4 - "weekly-rollup.ts"
Cohesion: 0.06
Nodes (48): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), reactivateLesson(), retireLesson(), expireLessons() (+40 more)

### Community 5 - ".getEffect"
Cohesion: 0.05
Nodes (71): account, answer, Binding, edit, event, id, oid, push (+63 more)

### Community 6 - "http/commands.ts"
Cohesion: 0.04
Nodes (79): recoverCTOInput(), admitPublisherRecovery(), Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact() (+71 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (107): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+99 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (114): resumablePilots(), matchingAdoptionDelivery(), writerOutbox(), LANES, coveredAdoption(), jiraQueueProgress(), nextStage(), deliveryTeamQueue() (+106 more)

### Community 9 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), followProduction(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE (+18 more)

### Community 10 - "decide-review.ts"
Cohesion: 0.05
Nodes (104): reviewedImplementer(), scratchInstructions(), assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE (+96 more)

### Community 11 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (46): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+38 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.09
Nodes (43): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+35 more)

### Community 13 - "index.ts"
Cohesion: 0.07
Nodes (47): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+39 more)

### Community 14 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (95): ProjectCard, assertDeliveryMayMutate(), admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+87 more)

### Community 15 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (58): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), Origin, previewResult (+50 more)

### Community 16 - "promotion-pr.ts"
Cohesion: 0.14
Nodes (31): Azure, AzureRead, containedIn(), lastFailure, observeProductionDeploy(), alreadyPromoted(), canonicalOrganization(), covers() (+23 more)

### Community 17 - "Outbox.tsx"
Cohesion: 0.04
Nodes (77): ChatMarkdown(), checkpointWorkHistory(), Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, DAYS, dueLessonDecisions() (+69 more)

### Community 18 - "activeEffectId"
Cohesion: 0.10
Nodes (60): hasLaneEffect(), readBackLegacyLane(), Route, Execute, assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold (+52 more)

### Community 19 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 20 - "App.tsx"
Cohesion: 0.05
Nodes (68): createConversationDrafts(), BrainDrawer(), keyOf(), LessonReviewProvider(), finish(), start(), sendingKey(), App() (+60 more)

### Community 21 - "scheduled-features.ts"
Cohesion: 0.14
Nodes (24): featureById(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), FeaturePublisher, publishFeature(), DeliveryPreflight (+16 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (56): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+48 more)

### Community 23 - "index.tsx"
Cohesion: 0.06
Nodes (93): OfficeProposal, RetrospectiveRecord, WeeklyRollup, lessonDecisionState(), OutboxLessonDecision(), authors, LinkedFeatures(), EmployeeJournal() (+85 more)

### Community 24 - ".emit"
Cohesion: 0.07
Nodes (76): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+68 more)

### Community 25 - "release-manifest.ts"
Cohesion: 0.11
Nodes (28): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+20 more)

### Community 26 - "Ticket"
Cohesion: 0.08
Nodes (39): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+31 more)

### Community 27 - "redactEvidence"
Cohesion: 0.07
Nodes (62): sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+54 more)

### Community 28 - ".save"
Cohesion: 0.09
Nodes (47): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+39 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (64): ActiveRelease, INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner() (+56 more)

### Community 30 - "incidents.ts"
Cohesion: 0.09
Nodes (53): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), incidentId(), FailedMailCheck (+45 more)

### Community 31 - "EffectIntent"
Cohesion: 0.06
Nodes (60): PublicationReceipt, humanDefaultAssignee(), Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+52 more)

### Community 32 - "OrgChart.tsx"
Cohesion: 0.12
Nodes (32): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+24 more)

### Community 33 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (73): coveredAuthority(), coveringOwner(), canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility() (+65 more)

### Community 34 - "effect.ts"
Cohesion: 0.05
Nodes (105): CommentIntent, HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard(), readBackOrThrow(), retryRead(), settleNotLanded() (+97 more)

### Community 35 - "delivery-authority.ts"
Cohesion: 0.04
Nodes (119): readBoundResult(), inspect(), unsettledFor(), expiredRefusal(), quotaObserver(), requireEmptyWriter(), writer(), pendingQuotaWriter() (+111 more)

### Community 36 - "trial-pr-edit.ts"
Cohesion: 0.13
Nodes (34): bindEditPacket(), editPatchTarget(), editPreState(), assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork() (+26 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (63): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+55 more)

### Community 38 - "knowledge.ts"
Cohesion: 0.04
Nodes (117): assessLessonGap(), assessment, sentence, assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems (+109 more)

### Community 39 - "ref_zod"
Cohesion: 0.07
Nodes (51): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), projectListScope(), goalEvidencePath(), AlertAssessor (+43 more)

### Community 40 - "knowledge/routes.ts"
Cohesion: 0.07
Nodes (33): knowledgeActivity(), knowledgeActivityPage(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode (+25 more)

### Community 41 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (59): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationEvidenceDigests() (+51 more)

### Community 42 - "assignment-prompt.ts"
Cohesion: 0.14
Nodes (22): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+14 more)

### Community 43 - "GitHubDelivery"
Cohesion: 0.05
Nodes (74): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict() (+66 more)

### Community 44 - "stopped-record.ts"
Cohesion: 0.06
Nodes (67): capabilityBlockedReviews(), latestReviews(), ActionFact, ActionStores, currentContract(), Finding, finding(), readback (+59 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (59): automaticPickupStatus(), createFeature(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertEnrollable(), bindFeature(), enrolled() (+51 more)

### Community 46 - "original-git.ts"
Cohesion: 0.16
Nodes (32): fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+24 more)

### Community 47 - "supplemental-assignment.ts"
Cohesion: 0.12
Nodes (54): assertAutomationEffects(), automationEffectsRefusal(), UnresolvedAutomationWrites, assessMajor(), majorCandidate(), baselineReturn(), majorNext(), majorGate() (+46 more)

### Community 48 - "cx"
Cohesion: 0.07
Nodes (68): labels, outboxSummary(), Directory(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark() (+60 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.08
Nodes (58): initiativePolicy, Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches(), improvementEligible() (+50 more)

### Community 50 - "engine.ts"
Cohesion: 0.04
Nodes (61): githubProgressAction(), timeout, firstGitHubMailbox(), openActions(), label(), newerThan(), observed(), pendingBuildTimings() (+53 more)

### Community 51 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "jira-azure/issue-publication.ts"
Cohesion: 0.13
Nodes (11): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+3 more)

### Community 54 - "agents.ts"
Cohesion: 0.04
Nodes (82): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+74 more)

### Community 55 - "notifications.ts"
Cohesion: 0.05
Nodes (51): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+43 more)

### Community 56 - "covered-alert/observe.ts"
Cohesion: 0.14
Nodes (27): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), closure() (+19 more)

### Community 57 - "prompts/ticket-history.ts"
Cohesion: 0.09
Nodes (37): historicalQAInterruptions(), ticketHistory(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), applies(), interruptedRunNote(), placeholder() (+29 more)

### Community 58 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (76): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+68 more)

### Community 60 - "indeterminate"
Cohesion: 0.10
Nodes (41): Classification, ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS (+33 more)

### Community 61 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 62 - "bot-redo/reconcile.ts"
Cohesion: 0.09
Nodes (62): automationMergePolicy(), REBASE, rebaseArgs(), rebaseComment(), belongsTo(), matchesRedo(), prefix(), redoBase() (+54 more)

### Community 63 - "owner-merged-stopped.ts"
Cohesion: 0.18
Nodes (20): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet() (+12 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (63): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+55 more)

### Community 65 - "display-check.ts"
Cohesion: 0.09
Nodes (30): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+22 more)

### Community 66 - "marker-correction.ts"
Cohesion: 0.07
Nodes (60): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+52 more)

### Community 67 - "repair.ts"
Cohesion: 0.16
Nodes (27): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, distinct() (+19 more)

### Community 68 - "time-scope.ts"
Cohesion: 0.17
Nodes (24): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), midnight(), TicketDay (+16 more)

### Community 69 - "coordination.ts"
Cohesion: 0.07
Nodes (38): reconcileNoticeConfirmations(), savePickup(), compatible(), dependencyCompletionKey(), dependencyEligibility(), issueKey(), observePrerequisites(), PrerequisiteSchema (+30 more)

### Community 70 - "scheduler.ts"
Cohesion: 0.12
Nodes (16): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+8 more)

### Community 71 - "unsettledEffects"
Cohesion: 0.07
Nodes (77): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+69 more)

### Community 72 - "Role"
Cohesion: 0.07
Nodes (90): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+82 more)

### Community 73 - "observe-reservations.ts"
Cohesion: 0.07
Nodes (74): material(), reservationOutbox(), failedTargetRun(), failing, passing, PushEvidence, PushResult, targetPush() (+66 more)

### Community 74 - "delivery-progress.ts"
Cohesion: 0.14
Nodes (23): BacklogPromotionAction, WriterReads, ChangeReader, description(), pendingDeliveryChange(), PendingIntent, Row, failedLookup() (+15 more)

### Community 75 - "outbox.ts"
Cohesion: 0.06
Nodes (46): Conversations, ctoInputIdentityMatches(), ctoInputRecovered(), finishLegacyItReadback(), metadataParkAction(), ADOPTION_STALLED_MS, deliveryStopKind(), projectOutbox() (+38 more)

### Community 76 - "app-config.ts"
Cohesion: 0.14
Nodes (22): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+14 more)

### Community 77 - "ITDeskBlockers.tsx"
Cohesion: 0.17
Nodes (19): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics() (+11 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (45): readOnlyHistory(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership() (+37 more)

### Community 79 - "trial-comment.ts"
Cohesion: 0.09
Nodes (46): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment, conversationUrl() (+38 more)

### Community 80 - ".transaction"
Cohesion: 0.13
Nodes (28): featureItemComplete(), reconcileFeatureCompletion(), document(), featureRoot(), manifestFromPlan(), helperTelemetry(), automaticEnabled(), automaticFeature() (+20 more)

### Community 81 - "vendor-readback-action.ts"
Cohesion: 0.09
Nodes (33): effectEvidenceRef(), investigationEvidence(), InvestigationEvidenceRow, workerEvidenceRef(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_SOURCE_PATHS (+25 more)

### Community 82 - "project-bindings.ts"
Cohesion: 0.13
Nodes (24): prUrl(), ProviderPR, readAzurePRs(), fullActivePRs(), observation(), PRRead, nativeRead(), preflightPRs() (+16 more)

### Community 83 - "scheduled-ownership-read.ts"
Cohesion: 0.15
Nodes (19): OwnershipRead, continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ReadOwnershipCandidate (+11 more)

### Community 84 - "metadata-park-words.ts"
Cohesion: 0.36
Nodes (10): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+2 more)

### Community 85 - "project-graphql.ts"
Cohesion: 0.07
Nodes (87): recheckBasePreflight(), harnessParkedCard(), Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane() (+79 more)

### Community 86 - "process.ts"
Cohesion: 0.05
Nodes (62): [id, job, ...extra], project, approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath() (+54 more)

### Community 87 - "architecture/audit.ts"
Cohesion: 0.16
Nodes (22): Audit, audit(), browser(), inventory(), sizeLimit, check(), additions(), compare() (+14 more)

### Community 88 - "run-accounting.ts"
Cohesion: 0.17
Nodes (17): BoundedRead, backfillClaudeCost(), CompletionReader, HELPER_STDOUT_MAX_BYTES, helperAccounting(), claudeAccounting(), COMPLETION_MAX_BYTES, completionAccounting() (+9 more)

### Community 89 - "read-only-stop.ts"
Cohesion: 0.11
Nodes (30): nextAttemptAt(), classifyStop(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopReason(), Run (+22 more)

### Community 90 - "pr-metadata.ts"
Cohesion: 0.13
Nodes (27): CommentReceipt, botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), ReadSource (+19 more)

### Community 91 - "planning-reroute.ts"
Cohesion: 0.14
Nodes (29): pendingCoveredBinding(), deliveryHumanHeld(), originalAlertClaimRows(), clearPlanningOwner(), Evidence, protectedPlanning(), rejectedDecision(), REROUTE_FINDINGS (+21 more)

### Community 92 - "writer-admission.ts"
Cohesion: 0.22
Nodes (23): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+15 more)

### Community 93 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 94 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+11 more)

### Community 95 - "installation-token.ts"
Cohesion: 0.16
Nodes (16): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, fetchTransport(), HttpsTransport, InstallationToken (+8 more)

### Community 96 - "features/commands.ts"
Cohesion: 0.13
Nodes (46): commandFeature(), reviewQuestions(), automaticIntakeWait(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+38 more)

### Community 97 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (54): candidateWorkspaceEnvironment(), QuotaAttribution, recordQuotaWriterSettings(), toolActivity(), workerActivity(), checkDirectory(), boundCodexResult(), BoundWriter (+46 more)

### Community 98 - "service-health.ts"
Cohesion: 0.07
Nodes (44): replacedReadback(), providerFailure(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+36 more)

### Community 99 - "quota-writer-attribution.ts"
Cohesion: 0.18
Nodes (17): done(), readBoundedNoFollow(), attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader() (+9 more)

### Community 100 - "observe-prs.ts"
Cohesion: 0.15
Nodes (25): resumeProviderReviews(), observe(), checksReadAgain(), rememberMajorStop(), inspectTarget(), oid(), proveAdvance(), publisherBase() (+17 more)

### Community 101 - "daily-cto.ts"
Cohesion: 0.06
Nodes (44): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage() (+36 more)

### Community 102 - "cms-source-coverage.ts"
Cohesion: 0.13
Nodes (21): cmsHandoffCommand(), cmsHandoffAction, cmsHandoffSelection(), flatCommand, jsonString, maximumId, selectedGitHubId(), CMS_SOURCE_COVERAGE_INSTRUCTIONS (+13 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.09
Nodes (25): snapshotText(), redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow (+17 more)

### Community 104 - "backlog-promotion.ts"
Cohesion: 0.05
Nodes (108): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+100 more)

### Community 105 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (43): project, [projectId, jobId, ...extra], file, project, root, projectById(), checkFailedNative(), completedClaim() (+35 more)

### Community 106 - "route-activation.ts"
Cohesion: 0.11
Nodes (40): ActiveEntry, GitHubAppConfig, RouteEntry, prEditProofRefusal(), scopedReadShortfall(), appHistory(), bindingMatches(), configuredBinding() (+32 more)

### Community 107 - "readBoundedNoFollowSync"
Cohesion: 0.22
Nodes (14): savedStageCompletion(), readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract() (+6 more)

### Community 109 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (98): currentOutbox(), requeueSpentPreflight(), initialBacklog(), initialManualStart(), recordCandidateCleanup(), cleanupDeliveryScratch(), maintenanceCandidate(), CandidateRemoval (+90 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "link-draft-issue.ts"
Cohesion: 0.16
Nodes (21): pendingQuotaBaseRecovery(), savedBoardUpdate(), validCardRead(), assertDraftClaimHistory(), DRAFT_COMMENT_REFUSAL, draftCommentOmitted(), omissionBinding(), omissionId() (+13 more)

### Community 112 - "telemetry.ts"
Cohesion: 0.10
Nodes (25): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+17 more)

### Community 113 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.07
Nodes (60): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, controllerEffects(), DEPLOY_PROJECT, CONTROLLER_ENTRY, ControllerPin (+52 more)

### Community 115 - "retired-completion.ts"
Cohesion: 0.11
Nodes (25): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, publishedWorkCleanedUp() (+17 more)

### Community 116 - "close-office-improvement.ts"
Cohesion: 0.18
Nodes (18): displayDescendant(), inHistoryOf(), regression(), onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub() (+10 more)

### Community 117 - "telemetry/report.ts"
Cohesion: 0.11
Nodes (26): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, ConfirmedSegment (+18 more)

### Community 118 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 119 - "delivery-evidence.ts"
Cohesion: 0.19
Nodes (21): followupAction(), activationContext(), bindDeliveryRequest(), currentQASelection(), deliveryEvidence(), directStage(), exactRequestVisit(), hasNativeVisit() (+13 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 122 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 123 - "jira-azure/workflow.ts"
Cohesion: 0.22
Nodes (14): applyIntakeObservation(), jiraIssueRows(), Carried, findingsOwedToRetest(), missingRetestDispositions(), MISSING_INTAKE, reconcileMailbox(), unusedMailbox() (+6 more)

### Community 124 - "failed-invocation.ts"
Cohesion: 0.21
Nodes (9): captureDeliveryFailures(), steps, QuotaGovernor, Resource, CapturedFailure, captureGitHubFailures(), captures, GitHubRefusalEvidence (+1 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 126 - "sign-in-unpark.ts"
Cohesion: 0.19
Nodes (18): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 127 - "sanitize"
Cohesion: 0.06
Nodes (67): assertConversationReadback(), ConversationResultSchema, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+59 more)

### Community 128 - "board-preflight.ts"
Cohesion: 0.06
Nodes (94): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+86 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "github-readiness.ts"
Cohesion: 0.12
Nodes (40): publishedClosingIssues(), majorBranch(), majorTurn(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), guardBoardMerge() (+32 more)

### Community 131 - "github-calls.ts"
Cohesion: 0.08
Nodes (19): bindGitHubRunner(), GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential(), ChildCredential (+11 more)

### Community 132 - "historical-follow-up.ts"
Cohesion: 0.22
Nodes (14): ProducedIssue, stoppedFollowUpWithoutReport(), readFollowUpOperations(), checkHistoricalFollowUp(), eligible(), historical(), historicalReader, missingArchive() (+6 more)

### Community 133 - "control-store.ts"
Cohesion: 0.19
Nodes (8): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 134 - "writer-recovery-view.ts"
Cohesion: 0.17
Nodes (20): quotaReplayBlocker(), restartStoppedWriters(), unchangedSinceAccepted(), ordinaryWriterRestart(), releaseFunds(), stoppedWriter(), stoppedWriterRun(), WriterRestartCandidate (+12 more)

### Community 135 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (37): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+29 more)

### Community 136 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.10
Nodes (21): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, InventoryScan, ContextThread, contextThread(), postedProjects() (+13 more)

### Community 138 - "module-facts.ts"
Cohesion: 0.27
Nodes (9): browser, contractGlobals(), Dependency, dependencyOf(), definitions(), moduleFacts(), visit(), literal() (+1 more)

### Community 139 - "launch-profile.ts"
Cohesion: 0.23
Nodes (10): aclRecordHasGrant(), executableAclsExcludeGrants(), Inode, reader, config(), ghLaunchProfile(), verify(), image() (+2 more)

### Community 140 - "shared.ts"
Cohesion: 0.08
Nodes (30): OwnerStepItem, ownerStepItems(), signIn(), Field, Option, Project, followUpPicture(), publishITReport() (+22 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.11
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 142 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (58): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+50 more)

### Community 143 - "offices.ts"
Cohesion: 0.12
Nodes (9): reconcileConversation(), QuestionNotifications, connectInitiative(), hasUnsavedOfficeMirror(), DELIVERY_CONCURRENCY, LOCAL_BINDINGS, recoveryReadProject(), Offices (+1 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+23 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "judge-resumes.ts"
Cohesion: 0.04
Nodes (74): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent(), IncidentChange (+66 more)

### Community 147 - "holdReason"
Cohesion: 0.03
Nodes (219): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+211 more)

### Community 148 - "features.ts"
Cohesion: 0.09
Nodes (39): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+31 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "checkout-status.ts"
Cohesion: 0.20
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+2 more)

### Community 151 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (59): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), APPROVED_REFUSAL (+51 more)

### Community 152 - "follow-up-tools.ts"
Cohesion: 0.09
Nodes (35): cardSchema, commentSchema, followUpReceipt(), FollowUpReceipt, followUpWrite(), FollowUpWrite, id, providerId (+27 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 154 - "stage-result-schema.ts"
Cohesion: 0.07
Nodes (42): ApproachSchema, declaredReviewInputSchema, CorrectionInput, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same() (+34 more)

### Community 155 - "validation-recheck.ts"
Cohesion: 0.17
Nodes (26): baseRefusal(), majorEvidence(), majorSeal(), Step, landedRepairs(), repairRefresh(), reviewedBase(), touchesUpgrade() (+18 more)

### Community 156 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "github.ts"
Cohesion: 0.05
Nodes (77): withGitHubOperation(), checkProvenance(), GitHubMonitor, responseBody(), issueBoardValue(), ISSUE_PAGE, isTimestamp(), ListedIssue (+69 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 160 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.10
Nodes (30): observeBinaryWrite(), childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline(), inactivityWatch(), At, Errno (+22 more)

### Community 163 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (28): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+20 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.17
Nodes (18): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+10 more)

### Community 165 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 166 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 167 - "retry-publication.ts"
Cohesion: 0.17
Nodes (11): shaPattern, Attempt, commit, date, files, id, pull, ref (+3 more)

### Community 168 - "deploy.ts"
Cohesion: 0.06
Nodes (71): projectData(), StoreDatabase, alive(), ControllerMachine, option(), realMachine(), runController(), abandon() (+63 more)

### Community 169 - "HistoryBudget"
Cohesion: 0.30
Nodes (3): boundedOutput(), HistoryBudget, moveBranch()

### Community 170 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.18
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), recordLink(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation (+9 more)

### Community 172 - "Store"
Cohesion: 0.03
Nodes (147): ConversationRetry, isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), originalQuotaReceipts(), outputs (+139 more)

### Community 173 - "remove-candidate.ts"
Cohesion: 0.13
Nodes (31): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+23 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.13
Nodes (23): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), sourceGap, priorComparisons(), savedSourceEvidence(), accessibilitySources(), Project (+15 more)

### Community 175 - "readArtifact"
Cohesion: 0.06
Nodes (67): HarnessControl, withHarnessWork(), actionInputs(), ActionInputs, extract(), changedAction(), pins(), artifactInstructions (+59 more)

### Community 176 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 177 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 178 - "codex-rollout.ts"
Cohesion: 0.24
Nodes (11): add(), CodexRequest, CodexRollout, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+3 more)

### Community 179 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 181 - "github-delivery.ts"
Cohesion: 0.03
Nodes (194): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+186 more)

### Community 182 - "edit-packet.ts"
Cohesion: 0.24
Nodes (10): QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision, PullFacts, TrialBinding (+2 more)

### Community 183 - "transport.ts"
Cohesion: 0.20
Nodes (7): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, WorkflowAuditTransport, DocumentMetadata, KnowledgeDocumentText

### Community 184 - "work-results.ts"
Cohesion: 0.09
Nodes (42): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+34 more)

### Community 185 - "github-check-selection.ts"
Cohesion: 0.06
Nodes (78): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+70 more)

### Community 186 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 187 - "observed.ts"
Cohesion: 0.05
Nodes (85): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), officeKnowledgeSnapshot(), lessonInProject() (+77 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (46): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+38 more)

### Community 190 - "release-unpark.ts"
Cohesion: 0.31
Nodes (7): checking, due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, compare(), highestStableAtLeast(), parts()

### Community 191 - "reconcile-ci-diagnosis.ts"
Cohesion: 0.10
Nodes (39): verifyMergeActions(), verifySuccessorRun(), verifySuccessorTag(), Fetch, NpmPublication, statementSchema, verifyNpmPublication(), recoverSuccessorPublication() (+31 more)

### Community 192 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 193 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 194 - "windowFor"
Cohesion: 0.43
Nodes (7): carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 195 - "upstream-window.ts"
Cohesion: 0.33
Nodes (6): ConfirmedWindows, CheckResult, checkUpstreamWindow(), commit, comparison, sha

### Community 196 - "run-evidence.ts"
Cohesion: 0.47
Nodes (4): comparable(), EvidenceOutcome, recordRunEvidence(), RunAccounting

### Community 197 - "run-usage.ts"
Cohesion: 0.40
Nodes (4): claudeUsage(), codexUsage(), count(), RunUsage

### Community 198 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 199 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 200 - "discovery-prompts.ts"
Cohesion: 0.70
Nodes (3): discoveryPrompt(), planPrompt(), planningContext()

### Community 201 - "work.ts"
Cohesion: 0.11
Nodes (24): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+16 more)

### Community 202 - "delivery-scratch.ts"
Cohesion: 0.27
Nodes (13): cleanOne(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry, detachedPath() (+5 more)

### Community 203 - "projects.ts"
Cohesion: 0.05
Nodes (59): file, run, runs, safeComparison(), sha, time, AUTO_ADOPT_BOTS, AutoAdoptBot (+51 more)

### Community 204 - "bounded-session-refresh.ts"
Cohesion: 0.50
Nodes (4): refreshUntilComplete(), refreshWithin(), SESSION_COMPLETE_WAIT, SESSION_READ_WAIT

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 207 - "HistoryRefusal"
Cohesion: 0.08
Nodes (56): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+48 more)

### Community 208 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 210 - "verified-ci-retry.ts"
Cohesion: 0.15
Nodes (21): assertQualitySourceBound(), Binding, entry, inventory, qualityBytes(), qualityScriptEvidence(), Read, sha (+13 more)

### Community 211 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (99): previouslyAssigned(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assignedAsExpected() (+91 more)

### Community 212 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 221 - "useOfficePreferences.ts"
Cohesion: 0.06
Nodes (28): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, releaseSoundEvents, themeColor (+20 more)

### Community 222 - "ref_node_crypto"
Cohesion: 0.10
Nodes (22): packedConsumerPnpmRepair(), sha256(), evidenceDirectory(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash() (+14 more)

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 228 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 235 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 239 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 243 - "ref_node_child_process"
Cohesion: 0.13
Nodes (11): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), file, folder, logs, root (+3 more)

### Community 247 - "write-credential-scope.ts"
Cohesion: 0.16
Nodes (17): KeychainKeySource, Execute, keychainKeySource(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute (+9 more)

### Community 250 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `ticket-evidence.ts`, `digest`, `weekly-rollup.ts`, `.getEffect`, `http/commands.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `provider-observation.ts`, `decide-review.ts`, `index.ts`, `assertDeliveryMayMutate`, `retrospective-subject.ts`, `promotion-pr.ts`, `activeEffectId`, `scheduled-features.ts`, `incidents/routes.ts`, `.emit`, `Ticket`, `.save`, `incidents.ts`, `EffectIntent`, `resume-arrivals.ts`, `effect.ts`, `delivery-authority.ts`, `trial-pr-edit.ts`, `ref_node_sqlite`, `knowledge.ts`, `knowledge/routes.ts`, `investigations/ledger.ts`, `assignment-prompt.ts`, `GitHubDelivery`, `stopped-record.ts`, `scheduled-captures.ts`, `original-git.ts`, `supplemental-assignment.ts`, `admit-improvement.ts`, `engine.ts`, `jira-azure/issue-publication.ts`, `agents.ts`, `notifications.ts`, `covered-alert/observe.ts`, `prompts/ticket-history.ts`, `cms-handoff/capture.ts`, `indeterminate`, `record-push.ts`, `bot-redo/reconcile.ts`, `ticket-stage-runner.ts`, `marker-correction.ts`, `time-scope.ts`, `coordination.ts`, `scheduler.ts`, `unsettledEffects`, `Role`, `observe-reservations.ts`, `delivery-progress.ts`, `outbox.ts`, `app-config.ts`, `ITDeskBlockers.tsx`, `scheduled-work.ts`, `trial-comment.ts`, `.transaction`, `vendor-readback-action.ts`, `project-bindings.ts`, `scheduled-ownership-read.ts`, `project-graphql.ts`, `process.ts`, `run-accounting.ts`, `read-only-stop.ts`, `pr-metadata.ts`, `planning-reroute.ts`, `writer-admission.ts`, `features/commands.ts`, `worker-runtime.ts`, `service-health.ts`, `daily-cto.ts`, `state-parts.ts`, `backlog-promotion.ts`, `failed-native-archive.ts`, `route-activation.ts`, `readBoundedNoFollowSync`, `SessionBridge`, `assignment-poll.ts`, `link-draft-issue.ts`, `deploy-command.ts`, `retired-completion.ts`, `close-office-improvement.ts`, `telemetry/report.ts`, `delivery-evidence.ts`, `observe-github-merges.ts`, `sign-in-unpark.ts`, `sanitize`, `board-preflight.ts`, `github-readiness.ts`, `historical-follow-up.ts`, `control-store.ts`, `writer-recovery-view.ts`, `session-bridge.ts`, `maintenance/maintenance.ts`, `offices.ts`, `cost-ledger.ts`, `judge-resumes.ts`, `holdReason`, `blocker-followups.ts`, `validation-recheck.ts`, `poll-timings.ts`, `github.ts`, `workflow-log/capture.ts`, `interrupted-work-recovery.ts`, `remove-candidate.ts`, `source-review-boundary.ts`, `readArtifact`, `it-request.ts`, `github-delivery.ts`, `observed.ts`, `release-unpark.ts`, `reconcile-ci-diagnosis.ts`, `run-evidence.ts`, `delivery-scratch.ts`, `HistoryRefusal`, `resume-control.ts`, `accessibility-sources.ts`, `ref_node_crypto`, `write-credential-scope.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `ticket-evidence.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09988385598141696 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `Store` to `board-preflight.ts`, `digest`, `github-readiness.ts`, `officeTime`, `.getEffect`, `writer-recovery-view.ts`, `run-retrospective.ts`, `http/commands.ts`, `resume-arrivals.ts`, `decide-review.ts`, `recovery-read-scope.ts`, `call-scope.ts`, `shared.ts`, `assertDeliveryMayMutate`, `retrospective-subject.ts`, `Outbox.tsx`, `activeEffectId`, `holdReason`, `App.tsx`, `stage-result-schema.ts`, `validation-recheck.ts`, `incidents.ts`, `resume-arrivals.ts`, `effect.ts`, `delivery-authority.ts`, `workflow-log/capture.ts`, `interrupted-work-recovery.ts`, `knowledge.ts`, `GitHubDelivery`, `remove-candidate.ts`, `original-git.ts`, `readArtifact`, `supplemental-assignment.ts`, `scheduled-captures.ts`, `scan.ts`, `github-delivery.ts`, `covered-alert/observe.ts`, `github-check-selection.ts`, `record-push.ts`, `release-unpark.ts`, `reconcile-ci-diagnosis.ts`, `owner-merged-stopped.ts`, `bot-redo/reconcile.ts`, `marker-correction.ts`, `coordination.ts`, `scheduler.ts`, `unsettledEffects`, `Role`, `observe-reservations.ts`, `delivery-progress.ts`, `outbox.ts`, `delivery-scratch.ts`, `projects.ts`, `scheduled-work.ts`, `HistoryRefusal`, `verified-ci-retry.ts`, `project-graphql.ts`, `planning-reroute.ts`, `writer-admission.ts`, `worker-runtime.ts`, `service-health.ts`, `observe-prs.ts`, `backlog-promotion.ts`, `assignment-poll.ts`, `link-draft-issue.ts`, `delivery-evidence.ts`, `failed-invocation.ts`, `observe-github-merges.ts`, `sign-in-unpark.ts`, `sanitize`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.0412669407644282 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `board-preflight.ts`, `github-readiness.ts`, `historical-follow-up.ts`, `.getEffect`, `http/commands.ts`, `run-retrospective.ts`, `release-marker-policy.ts`, `decide-review.ts`, `assertDeliveryMayMutate`, `maintenance/maintenance.ts`, `holdReason`, `follow-up-tools.ts`, `validation-recheck.ts`, `resume-arrivals.ts`, `effect.ts`, `delivery-authority.ts`, `trial-pr-edit.ts`, `GitHubDelivery`, `Store`, `remove-candidate.ts`, `supplemental-assignment.ts`, `engine.ts`, `github-delivery.ts`, `edit-packet.ts`, `covered-alert/observe.ts`, `github-check-selection.ts`, `observed.ts`, `cms-handoff/capture.ts`, `record-push.ts`, `workflow-audit/audit.ts`, `reconcile-ci-diagnosis.ts`, `marker-correction.ts`, `unsettledEffects`, `Role`, `outbox.ts`, `scheduled-work.ts`, `HistoryRefusal`, `vendor-readback-action.ts`, `scheduled-ownership-read.ts`, `accessibility-sources.ts`, `project-graphql.ts`, `pr-metadata.ts`, `planning-reroute.ts`, `worker-runtime.ts`, `quota-writer-attribution.ts`, `failed-native-archive.ts`, `delivery-evidence.ts`, `sanitize`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.055134925257231605 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06876727473742399 - nodes in this community are weakly interconnected._