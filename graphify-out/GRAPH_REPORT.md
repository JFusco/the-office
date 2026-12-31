# Graph Report - the-office  (2026-12-31)

## Corpus Check
- 2090 files · ~977,805 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11685 nodes · 56475 edges · 234 communities (225 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1605 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8cf90d05`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- read-only-stop.ts
- publish-metadata.ts
- MapView.tsx
- officeTime
- reconcile-ci-diagnosis.ts
- assignment-poll-interval.ts
- action-maintenance.ts
- run-retrospective.ts
- resume-arrivals.ts
- validation-recheck.ts
- ref_node_util
- recovery-read-scope.ts
- call-scope.ts
- index.ts
- metadata-recheck-cards.ts
- deliveryInputSha256
- it-specialist.ts
- Conversation.tsx
- pr-observation-shape.ts
- credential-spans.ts
- App.tsx
- paired-tests.ts
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- retrospective-facts.ts
- display-check.ts
- .save
- readBoundedBytesNoFollowSync
- knowledge.ts
- github/issue-publication.ts
- PeoplePanel.tsx
- HarnessRequest
- .emit
- stale-base-update.ts
- GitHubDelivery
- ref_node_sqlite
- checkedProjectKey
- Execute
- jira-azure/issue-publication.ts
- investigations/ledger.ts
- goal-reviews.ts
- assignment-prompt.ts
- sync-incidents.ts
- scheduled-captures.ts
- Offices
- scan.ts
- cx
- admit-improvement.ts
- outbox.ts
- weekly-rollup.ts
- credential-spans.ts
- stopped-record.ts
- ref_zod
- resolve-recipient.ts
- digest
- current-outbox.ts
- refresh-issue-state.cjs
- producer.ts
- ref_node_crypto
- pre-push-boundary.ts
- github-readiness.ts
- trial-pr-edit.ts
- ticket-stage-runner.ts
- jira-time.ts
- metadata-admission.ts
- verify-retirement.ts
- time-scope.ts
- coordination-pump.ts
- scheduler.ts
- delivery-retry.ts
- Role
- observe-reservations.ts
- rate-limit-samples.ts
- time-ledger.ts
- handoff-admission.ts
- pr-metadata.ts
- scheduled-work.ts
- publish-pr.ts
- intent.ts
- metadata-context.ts
- shared.ts
- backlog-promotion.ts
- Ticket
- effect.ts
- features/workflow.ts
- Engine
- run-accounting.ts
- jira-stage.ts
- identity-runtime.ts
- activeEffectId
- supplemental-assignment.ts
- history-budget.ts
- source-scan-archive.ts
- ticket-evidence.ts
- features/commands.ts
- local-config.ts
- service-health.ts
- publisher-wait.ts
- dependencyEligibility
- interrupted-work-recovery.ts
- preferences-store.ts
- .open
- reconcileGitHubWrite
- service-plist.ts
- write-boundary.ts
- failed-native-archive.ts
- http/commands.ts
- accessibility-sources.ts
- snapshot-stores.ts
- projects.ts
- marker-correction.ts
- draft-provenance.ts
- deploy-command.ts
- source-review-evidence.ts
- agents.ts
- telemetry.ts
- on-merge-sync.cjs
- board-preflight.ts
- merge-wiki-sync.cjs
- .transaction
- detail-html.cjs
- ControlStore
- transport.ts
- observe-github-merges.ts
- time-readback.ts
- sanitize
- follow-up-tools.ts
- audit-plan-candidates.cjs
- .getEffect
- owner-merged-stopped.ts
- blocker-followups.ts
- close-office-improvement.ts
- windowFor
- SyncStatus.tsx
- TicketJob
- session-context-client.ts
- ITDeskBlockers.tsx
- compare-handoffs.ts
- work.ts
- session-bridge.ts
- backlog-status.ts
- hours-history.ts
- cost-ledger.ts
- archive-plan.cjs
- incidents.ts
- return-to-pickup.ts
- features.ts
- session-context-file.ts
- replay.ts
- currentAssignment
- maintenance/maintenance.ts
- harness-baseline.ts
- RecoveryReadEvidence
- CommandRegistry
- poll-timings.ts
- pr-observation-graphql.ts
- routing.cjs
- cto-collector.ts
- wiki-graph.cjs
- plans.cjs
- spawn-command.ts
- install-service.mjs
- session-context-file.ts
- inspect.ts
- cms-handoff/ledger.ts
- unit-test-scope.mjs
- controller-runtime.ts
- cms-source-coverage.ts
- provider-evidence.ts
- session-scope.ts
- marker-correction-task.ts
- remove-candidate.ts
- source-review-boundary.ts
- office-authors.ts
- it-request.ts
- original-evidence.ts
- trial-comment.ts
- dependabot-tracker-timeline.ts
- ref_node_child_process
- github-delivery.ts
- observe-prs.ts
- checkout-status.ts
- repair.ts
- common.cjs
- excerpts.ts
- observed.ts
- reconcile-merges.cjs
- workflow-audit/audit.ts
- release-marker-policy.ts
- call-ledger.ts
- cms-handoff/capture.ts
- pre-tool-command-inventory.ts
- npm-inventory.ts
- daily-cto.ts
- retry-publication.ts
- goal-reporting.ts
- source-comparison-packet.ts
- DeploymentFence
- daily-goal-coverage.ts
- evidence-digest.ts
- delivery-scratch.ts
- readiness/failed-check-diagnosis.ts
- project-policy-config.ts
- retired-links.cjs
- merge-summary.ts
- covered-alert/observe.ts
- offices.ts
- metadata-park-words.ts
- verified-ci-retry.ts
- sealed-source-capture.ts
- useLiveTiming.ts
- validate_pr_body.cjs
- extract-worker.mjs
- delivery-subject.ts
- observe-metadata-parks.ts
- extract-worker.mjs
- SessionBridge
- live-reach.ts
- schema-refusal.ts
- JiraWorklogTransport
- exit-failure.ts
- session-snapshot-cleanup.ts
- observeAutomaticReturn
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts
- config.ts
- validate_wiki_pr_body.cjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 827 edges
2. `TicketJob` - 508 edges
3. `digest()` - 475 edges
4. `GitHubDelivery` - 274 edges
5. `command()` - 222 edges
6. `holdReason()` - 214 edges
7. `currentAssignment()` - 214 edges
8. `workKey()` - 176 edges
9. `OfficeSnapshot` - 168 edges
10. `StageResult` - 166 edges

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
- 2-file cycle: `server/delivery/readiness/automation-merge.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts`
- 2-file cycle: `server/delivery/recovery/marker/recheck.ts -> server/scheduling/requests.ts -> server/delivery/recovery/marker/recheck.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (234 total, 9 thin omitted)

### Community 0 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (34): nextAttemptAt(), classifyStop(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopReason() (+26 more)

### Community 1 - "publish-metadata.ts"
Cohesion: 0.11
Nodes (44): CLOSING_LINK_QUERY, queueCorrectedMetadata(), readCorrection(), selection, sha, unpublished(), verifyCorrection(), correctionPush() (+36 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.03
Nodes (101): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge() (+93 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (109): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+101 more)

### Community 4 - "reconcile-ci-diagnosis.ts"
Cohesion: 0.18
Nodes (25): verifyMergeActions(), verifiedSuccessorForCloseout(), assertNoCIAuditConflict(), Audit, AuditResult, completedCIAuditReaders(), decision(), Observation (+17 more)

### Community 5 - "assignment-poll-interval.ts"
Cohesion: 0.14
Nodes (20): cleanupDue(), BACKLOG_PROMOTION, defaultPickupStatus(), unsettledAlert(), firstLane(), instruction(), LaneMove, move() (+12 more)

### Community 6 - "action-maintenance.ts"
Cohesion: 0.53
Nodes (4): ActionFact, harperReviewed(), maintenanceAction(), nativeReadbackOwner()

### Community 7 - "run-retrospective.ts"
Cohesion: 0.04
Nodes (134): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), Origin, prepareSuggestion() (+126 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.03
Nodes (157): matchingAdoptionDelivery(), failedLookup(), stopInstruction(), Stopped, stoppedDeliveryTitle(), writerOutbox(), pairedQASummary(), LANES (+149 more)

### Community 9 - "validation-recheck.ts"
Cohesion: 0.16
Nodes (42): majorBranch(), openJobOwner(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), currentMergeChecks() (+34 more)

### Community 10 - "ref_node_util"
Cohesion: 0.05
Nodes (116): assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), recoverCompletedQuota(), reviewedImplementer(), scratchInstructions(), RefusalPickupParkFailure, APPROACH_GUIDANCE (+108 more)

### Community 11 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (41): CallCounts, currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+33 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.08
Nodes (43): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+35 more)

### Community 13 - "index.ts"
Cohesion: 0.06
Nodes (49): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+41 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (74): admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), effectiveParkPickup(), REVIEWABLE (+66 more)

### Community 15 - "deliveryInputSha256"
Cohesion: 0.05
Nodes (76): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+68 more)

### Community 16 - "it-specialist.ts"
Cohesion: 0.13
Nodes (24): replacedReadback(), providerFailure(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+16 more)

### Community 17 - "Conversation.tsx"
Cohesion: 0.09
Nodes (37): matchesDeliveryVisit(), ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown (+29 more)

### Community 18 - "pr-observation-shape.ts"
Cohesion: 0.14
Nodes (24): timeout, withGitHubOperation(), githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), enumValue() (+16 more)

### Community 19 - "credential-spans.ts"
Cohesion: 0.05
Nodes (70): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+62 more)

### Community 20 - "App.tsx"
Cohesion: 0.05
Nodes (70): outboxSummary(), activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction (+62 more)

### Community 21 - "paired-tests.ts"
Cohesion: 0.08
Nodes (49): baseRefusal(), Candidate, ancestry, deferred, nodeCases(), observedCases(), pass, plan (+41 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (67): actionFacts(), ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+59 more)

### Community 23 - "index.tsx"
Cohesion: 0.04
Nodes (143): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review() (+135 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.05
Nodes (113): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+105 more)

### Community 25 - "deploy.ts"
Cohesion: 0.08
Nodes (64): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), ControllerEffects, DEPLOY_PROJECT (+56 more)

### Community 26 - "retrospective-facts.ts"
Cohesion: 0.05
Nodes (65): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+57 more)

### Community 27 - "display-check.ts"
Cohesion: 0.06
Nodes (67): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+59 more)

### Community 28 - ".save"
Cohesion: 0.08
Nodes (50): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+42 more)

### Community 29 - "readBoundedBytesNoFollowSync"
Cohesion: 0.07
Nodes (62): [cmd,...rawArgs], ghConfigIsCurrent(), AppTrialCommandIO, record(), INVENTORY_FILE, writeDurableIfAbsent(), recoveryFile(), restoreInventory() (+54 more)

### Community 30 - "knowledge.ts"
Cohesion: 0.09
Nodes (41): assignmentQuery(), digest(), learningMetrics(), learningSignals(), LessonBrainAudit, LessonBrainOverlap, recordAcceptedKnowledge(), recordCitations() (+33 more)

### Community 31 - "github/issue-publication.ts"
Cohesion: 0.08
Nodes (40): GitHubFeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+32 more)

### Community 32 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (39): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+31 more)

### Community 33 - "HarnessRequest"
Cohesion: 0.07
Nodes (92): unreplayableQuotaWriter(), writerRestartInstruction(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds() (+84 more)

### Community 34 - ".emit"
Cohesion: 0.04
Nodes (73): currentOutbox(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+65 more)

### Community 35 - "stale-base-update.ts"
Cohesion: 0.06
Nodes (81): inspectionOverrides(), retiredStageClaim(), METADATA_FINDING, TEST_MERGE_MISMATCH, teamReviewedHead(), blockEffects(), intent(), receipt() (+73 more)

### Community 36 - "GitHubDelivery"
Cohesion: 0.05
Nodes (71): AlertContext, dispatchLeadAssessment(), unadmitted(), readSuppliedInstructions(), suppliedInstructionsBlock(), suppliedInstructionsReference(), GitHubDelivery, checksFailed() (+63 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (74): assessmentSubject(), originalWriter(), privateInventory(), backupDependencies(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+66 more)

### Community 38 - "checkedProjectKey"
Cohesion: 0.06
Nodes (74): assessLessonGap(), assessment, sentence, AssignmentHints, common, problems, products, relevantNote() (+66 more)

### Community 39 - "Execute"
Cohesion: 0.10
Nodes (46): Execute, readBackOrThrow(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane() (+38 more)

### Community 40 - "jira-azure/issue-publication.ts"
Cohesion: 0.14
Nodes (12): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+4 more)

### Community 41 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (36): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+28 more)

### Community 42 - "goal-reviews.ts"
Cohesion: 0.21
Nodes (15): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+7 more)

### Community 43 - "assignment-prompt.ts"
Cohesion: 0.11
Nodes (22): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), prepareExposure() (+14 more)

### Community 44 - "sync-incidents.ts"
Cohesion: 0.08
Nodes (46): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), identity(), reserved (+38 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (54): automaticPickupStatus(), createFeature(), approvedDelivery(), bindDelivery(), featureEffectGate(), bindFeature(), enrolled(), assessmentSignal() (+46 more)

### Community 46 - "Offices"
Cohesion: 0.14
Nodes (5): QuestionNotifications, connectInitiative(), recoveryReadProject(), Offices, markCaptureStart()

### Community 47 - "scan.ts"
Cohesion: 0.14
Nodes (18): RequestContext, ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport, alternatingIndex() (+10 more)

### Community 48 - "cx"
Cohesion: 0.07
Nodes (64): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+56 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (83): GitHubOperations, writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY (+75 more)

### Community 50 - "outbox.ts"
Cohesion: 0.06
Nodes (74): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), metadataParkAction(), ADOPTION_STALLED_MS, deliveryStopKind(), firstGitHubMailbox(), openActions() (+66 more)

### Community 51 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (29): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLearningPackets(), packetReferences(), BRAIN_SCOPE, retired() (+21 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.08
Nodes (59): WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, MailCheckOutcome, normalizeCause(), IncidentCollector (+51 more)

### Community 54 - "ref_zod"
Cohesion: 0.07
Nodes (30): ApproachSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, CurrentOfficeQAReportSchema, LegacyOfficeQAReportSchema, OfficeQAReportSchema, text (+22 more)

### Community 55 - "resolve-recipient.ts"
Cohesion: 0.15
Nodes (16): DirectoryConnection, DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search (+8 more)

### Community 56 - "digest"
Cohesion: 0.03
Nodes (255): recoverCTOInput(), resolution(), actionInventory(), readOriginalWriter(), inventory(), readArtifact(), requireProof(), closeoutReceipt() (+247 more)

### Community 57 - "current-outbox.ts"
Cohesion: 0.10
Nodes (35): BacklogPromotionAction, WriterReads, vendorReadbackConversationHistory(), vendorRetrospective(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt() (+27 more)

### Community 58 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 59 - "producer.ts"
Cohesion: 0.11
Nodes (26): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+18 more)

### Community 60 - "ref_node_crypto"
Cohesion: 0.04
Nodes (82): isFailedITReport(), isInternalReportMessage(), report(), single(), Fetch, NpmPublication, statementSchema, packedConsumerPnpmRepair() (+74 more)

### Community 61 - "pre-push-boundary.ts"
Cohesion: 0.19
Nodes (13): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+5 more)

### Community 62 - "github-readiness.ts"
Cohesion: 0.07
Nodes (71): accountedWrite(), publishedHead(), sha(), PinCourierCommitHeadMismatch, approveMerge(), AdoptionBinding, assertAutomationAuthority(), guardBoardMerge() (+63 more)

### Community 63 - "trial-pr-edit.ts"
Cohesion: 0.09
Nodes (43): bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive, Revision (+35 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (85): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+77 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.11
Nodes (38): twgProfile(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+30 more)

### Community 66 - "metadata-admission.ts"
Cohesion: 0.13
Nodes (35): assertParkLocal(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt() (+27 more)

### Community 67 - "verify-retirement.ts"
Cohesion: 0.23
Nodes (16): OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims() (+8 more)

### Community 68 - "time-scope.ts"
Cohesion: 0.19
Nodes (22): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+14 more)

### Community 69 - "coordination-pump.ts"
Cohesion: 0.10
Nodes (43): pendingCoveredBinding(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+35 more)

### Community 70 - "scheduler.ts"
Cohesion: 0.19
Nodes (11): fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied(), foreignWork() (+3 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.05
Nodes (85): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+77 more)

### Community 72 - "Role"
Cohesion: 0.07
Nodes (89): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+81 more)

### Community 73 - "observe-reservations.ts"
Cohesion: 0.07
Nodes (77): material(), reservationOutbox(), deliveryRetryDecisions(), inheritedOverrides, inspectionEnv, failedTargetRun(), failing, passing (+69 more)

### Community 74 - "rate-limit-samples.ts"
Cohesion: 0.11
Nodes (13): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, QuotaGovernor, iso(), of() (+5 more)

### Community 75 - "time-ledger.ts"
Cohesion: 0.15
Nodes (25): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Board, boardHours(), coverageSeconds(), fullReceipt() (+17 more)

### Community 76 - "handoff-admission.ts"
Cohesion: 0.12
Nodes (31): actionKey(), bindHandoff(), bound(), CATEGORIZED, claimed(), Entry, episodeAt(), executing() (+23 more)

### Community 77 - "pr-metadata.ts"
Cohesion: 0.10
Nodes (36): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), attestedDescriptionProof(), Binding, historyBeforeWrite(), matchesBoundDescription() (+28 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (50): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership (+42 more)

### Community 79 - "publish-pr.ts"
Cohesion: 0.13
Nodes (25): retryRead(), createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict, pullRequestObservation(), assertCandidate(), Candidate, Execute (+17 more)

### Community 80 - "intent.ts"
Cohesion: 0.08
Nodes (41): itChatPrompt(), savedImplementation(), sha(), sourceFiles(), ContinuationIO, nativeIO, assertOwnership(), decideImplementation() (+33 more)

### Community 81 - "metadata-context.ts"
Cohesion: 0.14
Nodes (31): acceptedConflictUpdate(), verifyAttestedPostWrite(), attestedMetadataAdvisories(), isAttestedMetadataFinding(), openAdvisory(), retainsMetadataAdvisories(), assertAttestedSelection(), attestedPredecessor() (+23 more)

### Community 82 - "shared.ts"
Cohesion: 0.02
Nodes (127): [id, job, ...extra], project, ctoInputIdentityMatches(), ctoInputRecovered(), Execute, Read, maintenanceCandidate(), CandidateRemoval (+119 more)

### Community 83 - "backlog-promotion.ts"
Cohesion: 0.16
Nodes (31): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold, CheckoutSource, currentCheckoutOwner() (+23 more)

### Community 84 - "Ticket"
Cohesion: 0.09
Nodes (35): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+27 more)

### Community 85 - "effect.ts"
Cohesion: 0.06
Nodes (65): coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), fixedPrewriter(), HarnessEffect, NEEDS_EFFECT_ID, runGuard() (+57 more)

### Community 86 - "features/workflow.ts"
Cohesion: 0.07
Nodes (61): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+53 more)

### Community 87 - "Engine"
Cohesion: 0.04
Nodes (58): ResumeProject, az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR (+50 more)

### Community 88 - "run-accounting.ts"
Cohesion: 0.08
Nodes (45): readBoundedNoFollow(), attributedThread(), add(), CodexRequest, CodexRollout, CodexTokens, FIELDS, codexHome() (+37 more)

### Community 89 - "jira-stage.ts"
Cohesion: 0.03
Nodes (117): ctoChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+109 more)

### Community 90 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (24): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+16 more)

### Community 91 - "activeEffectId"
Cohesion: 0.04
Nodes (149): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+141 more)

### Community 92 - "supplemental-assignment.ts"
Cohesion: 0.14
Nodes (43): assessMajor(), majorEvidence(), majorSeal(), Step, installerReturn(), previousQA(), requirePreviousTermination(), PairedQAError (+35 more)

### Community 93 - "history-budget.ts"
Cohesion: 0.14
Nodes (14): readCandidate(), boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, moveBranch(), Execute (+6 more)

### Community 94 - "source-scan-archive.ts"
Cohesion: 0.12
Nodes (15): CaptureRecipient, archiveBinding, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, buildSourcePacket(), prepareSourceEvidence() (+7 more)

### Community 95 - "ticket-evidence.ts"
Cohesion: 0.15
Nodes (21): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+13 more)

### Community 96 - "features/commands.ts"
Cohesion: 0.18
Nodes (34): commandFeature(), reviewQuestions(), readEvidence(), automaticIntakeWait(), privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption(), draftScopeWait() (+26 more)

### Community 97 - "local-config.ts"
Cohesion: 0.08
Nodes (49): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope() (+41 more)

### Community 98 - "service-health.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), ProviderStatusChecks (+14 more)

### Community 99 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 100 - "dependencyEligibility"
Cohesion: 0.14
Nodes (28): deliveryIntakeBlocker(), intakeControls(), appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues() (+20 more)

### Community 101 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 102 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 103 - ".open"
Cohesion: 0.08
Nodes (26): snapshotText(), redactedText(), checkpointLabel(), LARGE_KEY_CHARS, plain(), RedactedEntries, redactEntries(), PartRow (+18 more)

### Community 104 - "reconcileGitHubWrite"
Cohesion: 0.07
Nodes (70): Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+62 more)

### Community 105 - "service-plist.ts"
Cohesion: 0.12
Nodes (28): ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare() (+20 more)

### Community 106 - "write-boundary.ts"
Cohesion: 0.12
Nodes (26): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential (+18 more)

### Community 107 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (51): withWriteCredential(), file, project, root, projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership (+43 more)

### Community 108 - "http/commands.ts"
Cohesion: 0.08
Nodes (43): configureNotices(), noticeState(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMarkerReview(), readerStage, laneRefusal (+35 more)

### Community 109 - "accessibility-sources.ts"
Cohesion: 0.12
Nodes (32): previouslyAssigned(), original(), observeSourceComparison(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields (+24 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 111 - "projects.ts"
Cohesion: 0.10
Nodes (30): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+22 more)

### Community 112 - "marker-correction.ts"
Cohesion: 0.09
Nodes (56): ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix() (+48 more)

### Community 113 - "draft-provenance.ts"
Cohesion: 0.09
Nodes (39): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+31 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.07
Nodes (55): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+47 more)

### Community 115 - "source-review-evidence.ts"
Cohesion: 0.09
Nodes (54): baseline, BaselineClaim, checkSourceComparison(), readRetainedSource(), matchesScannerObservation(), openSourceCapture(), checkedScope, compareSource() (+46 more)

### Community 116 - "agents.ts"
Cohesion: 0.03
Nodes (104): candidateWorkspaceEnvironment(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, Execute, SUPPLIED_INSTRUCTIONS_LIMIT, suppliedInstructionsCodexArguments(), markerReceipt(), followupAction() (+96 more)

### Community 117 - "telemetry.ts"
Cohesion: 0.08
Nodes (39): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+31 more)

### Community 118 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 119 - "board-preflight.ts"
Cohesion: 0.09
Nodes (67): hasOrdinaryLaneWrite(), restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation(), blockedBoardEpisodeId(), blockedBoardHistory() (+59 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - ".transaction"
Cohesion: 0.09
Nodes (19): featureById(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), FeatureReviewRunner, FeatureWorkflow (+11 more)

### Community 122 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 123 - "ControlStore"
Cohesion: 0.15
Nodes (7): DailyCTO, EvidenceRequestConflict, queueGoalEvidenceRequest(), Briefing, saveReviewBriefing(), ControlStore, DailyCTOReport

### Community 124 - "transport.ts"
Cohesion: 0.12
Nodes (24): auditGhOptions, logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+16 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "time-readback.ts"
Cohesion: 0.12
Nodes (23): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+15 more)

### Community 127 - "sanitize"
Cohesion: 0.03
Nodes (92): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), assertConversationReadback(), ConversationResultSchema, Conversations (+84 more)

### Community 128 - "follow-up-tools.ts"
Cohesion: 0.12
Nodes (25): CmsFollowUpContext, cmsFollowUpInstructions(), cardSchema, commentSchema, followUpCommandFormat(), followUpReceipt(), FollowUpReceipt, followUpWrite() (+17 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - ".getEffect"
Cohesion: 0.20
Nodes (15): CommentReceipt, botEditor(), comparePatchHistory(), matchesPatchTarget(), observeMetadataPatch(), editQualification(), isFirstAppEdit(), AppTrialResult (+7 more)

### Community 131 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 132 - "blocker-followups.ts"
Cohesion: 0.23
Nodes (20): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), APPROVED_REFUSAL (+12 more)

### Community 133 - "close-office-improvement.ts"
Cohesion: 0.18
Nodes (18): displayDescendant(), inHistoryOf(), regression(), onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub() (+10 more)

### Community 134 - "windowFor"
Cohesion: 0.33
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 135 - "SyncStatus.tsx"
Cohesion: 0.22
Nodes (15): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+7 more)

### Community 136 - "TicketJob"
Cohesion: 0.06
Nodes (79): requeueSpentPreflight(), initialManualStart(), recordCandidateCleanup(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), originalWriterPull() (+71 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.09
Nodes (23): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, InventoryScan, ContextThread (+15 more)

### Community 138 - "ITDeskBlockers.tsx"
Cohesion: 0.09
Nodes (35): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+27 more)

### Community 139 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 140 - "work.ts"
Cohesion: 0.08
Nodes (37): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+29 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.11
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 142 - "backlog-status.ts"
Cohesion: 0.13
Nodes (17): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), Field, Option, Project, origin, sourceMarker (+9 more)

### Community 143 - "hours-history.ts"
Cohesion: 0.11
Nodes (31): account, answer, Binding, edit, event, id, oid, push (+23 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.11
Nodes (35): NOT_LANDED_SETTLE_MS, settleNotLanded(), likePrefix(), captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION (+27 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "incidents.ts"
Cohesion: 0.05
Nodes (59): PacketInput, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent() (+51 more)

### Community 147 - "return-to-pickup.ts"
Cohesion: 0.18
Nodes (18): commentAuthor(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+10 more)

### Community 148 - "features.ts"
Cohesion: 0.09
Nodes (39): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+31 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "replay.ts"
Cohesion: 0.15
Nodes (19): blobJson(), cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree, hasExpectedHeading() (+11 more)

### Community 151 - "currentAssignment"
Cohesion: 0.05
Nodes (97): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+89 more)

### Community 152 - "maintenance/maintenance.ts"
Cohesion: 0.03
Nodes (124): qualify(), maintenancePolicies(), worker(), captureMaintenanceStep(), sourceReview(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance (+116 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 156 - "poll-timings.ts"
Cohesion: 0.14
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (40): responseBody(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns() (+32 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "cto-collector.ts"
Cohesion: 0.20
Nodes (17): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+9 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.12
Nodes (24): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+16 more)

### Community 163 - "install-service.mjs"
Cohesion: 0.21
Nodes (9): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), file, folder, logs (+1 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.19
Nodes (16): Bound, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline (+8 more)

### Community 165 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 166 - "cms-handoff/ledger.ts"
Cohesion: 0.22
Nodes (15): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+7 more)

### Community 167 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 168 - "controller-runtime.ts"
Cohesion: 0.13
Nodes (15): project, [projectId, jobId, ...extra], projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option() (+7 more)

### Community 169 - "cms-source-coverage.ts"
Cohesion: 0.20
Nodes (14): CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance() (+6 more)

### Community 170 - "provider-evidence.ts"
Cohesion: 0.15
Nodes (14): id, job, pageSchema, repository, RunBinding, runSchema, sha, step (+6 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 172 - "marker-correction-task.ts"
Cohesion: 0.09
Nodes (41): Classification, correctionChecks(), requiredScripts(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep (+33 more)

### Community 173 - "remove-candidate.ts"
Cohesion: 0.08
Nodes (47): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+39 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.23
Nodes (15): sourceGap, coverage, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps() (+7 more)

### Community 175 - "office-authors.ts"
Cohesion: 0.07
Nodes (67): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+59 more)

### Community 176 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 177 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 178 - "trial-comment.ts"
Cohesion: 0.08
Nodes (60): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+52 more)

### Community 179 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+2 more)

### Community 180 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 181 - "github-delivery.ts"
Cohesion: 0.04
Nodes (128): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+120 more)

### Community 182 - "observe-prs.ts"
Cohesion: 0.14
Nodes (25): queueMergeNotice(), botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+17 more)

### Community 183 - "checkout-status.ts"
Cohesion: 0.19
Nodes (11): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus(), statusForms, assertCompleteStatusTrace(), passive (+3 more)

### Community 184 - "repair.ts"
Cohesion: 0.07
Nodes (72): jsonText(), Source, workResults(), safeOrigin(), Checks, ChecksForHead, labels, Observation (+64 more)

### Community 185 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 186 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 187 - "observed.ts"
Cohesion: 0.05
Nodes (82): DeclaredReviewInput, writerHandoffSchema, assessments(), forLesson(), chatRecords(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+74 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "workflow-audit/audit.ts"
Cohesion: 0.12
Nodes (28): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+20 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 192 - "cms-handoff/capture.ts"
Cohesion: 0.22
Nodes (12): cmsCaptureContext(), CmsCaptureRefusal, CmsCaptureWitness, originShape, payloadShape, proofStage(), responseShape, verifyCmsCapture() (+4 more)

### Community 193 - "pre-tool-command-inventory.ts"
Cohesion: 0.24
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 194 - "npm-inventory.ts"
Cohesion: 0.26
Nodes (12): assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack(), relative() (+4 more)

### Community 195 - "daily-cto.ts"
Cohesion: 0.23
Nodes (8): evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), DailyResultSchema, FreshDailyResultSchema, SeenReports, WAITING, waitingReport()

### Community 196 - "retry-publication.ts"
Cohesion: 0.17
Nodes (11): Attempt, commit, date, files, id, pull, ref, refresh (+3 more)

### Community 197 - "goal-reporting.ts"
Cohesion: 0.30
Nodes (10): answersGoalEvidenceRequest(), acceptedGoalReport(), GOAL_REPORT_GUIDANCE, GoalReport, goalReportContext(), GoalReportSchema, isCompletedPMAnswerTo(), permitsGoalEvidenceReturn() (+2 more)

### Community 198 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 199 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 200 - "daily-goal-coverage.ts"
Cohesion: 0.24
Nodes (8): dailyGoalCoverage(), repeats(), DailyCTOBriefing, DailyCTOResult, DailyGoalUpdate, GoalEvidenceRequest, GoalProgress, GoalStatus

### Community 201 - "evidence-digest.ts"
Cohesion: 0.44
Nodes (7): ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), RequirementPostimage

### Community 202 - "delivery-scratch.ts"
Cohesion: 0.25
Nodes (14): cleanOne(), cleanupDeliveryScratch(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry (+6 more)

### Community 203 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.07
Nodes (56): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+48 more)

### Community 204 - "project-policy-config.ts"
Cohesion: 0.28
Nodes (7): cmsSourceHandoffPolicy, CmsSourceHandoffPolicy, githubNodeId, githubObjectId, positiveId, parseHolds(), policySchema

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "merge-summary.ts"
Cohesion: 0.36
Nodes (7): clamp(), LIMITS, MergedPR, plainSlackText(), section(), shippedSummary(), mergeText()

### Community 207 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (54): assessOriginal(), privatePath(), coveredAuthority(), assertNoCheckoutFilters(), records(), unreadable(), classifyCommitProbe(), assertReadAcquisition() (+46 more)

### Community 208 - "offices.ts"
Cohesion: 0.08
Nodes (33): ConversationRetry, reconcileConversation(), sourceVersions(), invalidateDismissals(), lastFailedMailCheck(), lastMailCheckOutcome(), mailboxFreeze(), observeProjects() (+25 more)

### Community 209 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 210 - "verified-ci-retry.ts"
Cohesion: 0.13
Nodes (21): graphifyPath, shaPattern, assertQualitySourceBound(), Binding, entry, inventory, qualityBytes(), qualityScriptEvidence() (+13 more)

### Community 211 - "sealed-source-capture.ts"
Cohesion: 0.36
Nodes (7): captureRecipient(), maximumSealedCapture, openCaptureEnvelope(), payload, readPrivateKey(), recipientFingerprint(), sealed

### Community 212 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "delivery-subject.ts"
Cohesion: 0.33
Nodes (5): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation()

### Community 216 - "observe-metadata-parks.ts"
Cohesion: 0.52
Nodes (6): idle(), intentState(), METADATA_PARKS_PER_OBSERVATION, observeMetadataParks(), sentState(), requeuePRReview()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 219 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 220 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 222 - "exit-failure.ts"
Cohesion: 0.60
Nodes (3): exitFailure(), MONTHS, providerLimit()

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 224 - "observeAutomaticReturn"
Cohesion: 1.00
Nodes (4): observeAutomaticReturn(), recheck(), recordMove(), stopOnMove()

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 235 - "config.ts"
Cohesion: 0.10
Nodes (46): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), currentApproval(), featureGate(), predecessorComplete(), planningContext() (+38 more)

### Community 243 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `read-only-stop.ts`, `publish-metadata.ts`, `reconcile-ci-diagnosis.ts`, `assignment-poll-interval.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `validation-recheck.ts`, `ref_node_util`, `index.ts`, `metadata-recheck-cards.ts`, `deliveryInputSha256`, `it-specialist.ts`, `paired-tests.ts`, `incidents/routes.ts`, `ref_node_fs`, `deploy.ts`, `retrospective-facts.ts`, `.save`, `knowledge.ts`, `github/issue-publication.ts`, `HarnessRequest`, `.emit`, `stale-base-update.ts`, `ref_node_sqlite`, `checkedProjectKey`, `Execute`, `jira-azure/issue-publication.ts`, `investigations/ledger.ts`, `goal-reviews.ts`, `assignment-prompt.ts`, `scheduled-captures.ts`, `Offices`, `admit-improvement.ts`, `outbox.ts`, `weekly-rollup.ts`, `digest`, `current-outbox.ts`, `ref_node_crypto`, `github-readiness.ts`, `trial-pr-edit.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `metadata-admission.ts`, `verify-retirement.ts`, `time-scope.ts`, `coordination-pump.ts`, `scheduler.ts`, `delivery-retry.ts`, `Role`, `observe-reservations.ts`, `time-ledger.ts`, `pr-metadata.ts`, `scheduled-work.ts`, `publish-pr.ts`, `intent.ts`, `metadata-context.ts`, `backlog-promotion.ts`, `Ticket`, `effect.ts`, `features/workflow.ts`, `Engine`, `run-accounting.ts`, `jira-stage.ts`, `identity-runtime.ts`, `activeEffectId`, `supplemental-assignment.ts`, `ticket-evidence.ts`, `features/commands.ts`, `dependencyEligibility`, `interrupted-work-recovery.ts`, `.open`, `reconcileGitHubWrite`, `write-boundary.ts`, `failed-native-archive.ts`, `http/commands.ts`, `accessibility-sources.ts`, `projects.ts`, `marker-correction.ts`, `draft-provenance.ts`, `source-review-evidence.ts`, `agents.ts`, `board-preflight.ts`, `.transaction`, `observe-github-merges.ts`, `time-readback.ts`, `sanitize`, `.getEffect`, `owner-merged-stopped.ts`, `blocker-followups.ts`, `close-office-improvement.ts`, `TicketJob`, `ITDeskBlockers.tsx`, `work.ts`, `session-bridge.ts`, `backlog-status.ts`, `hours-history.ts`, `cost-ledger.ts`, `incidents.ts`, `return-to-pickup.ts`, `currentAssignment`, `maintenance/maintenance.ts`, `pr-observation-graphql.ts`, `inspect.ts`, `cms-handoff/ledger.ts`, `controller-runtime.ts`, `marker-correction-task.ts`, `remove-candidate.ts`, `source-review-boundary.ts`, `office-authors.ts`, `it-request.ts`, `original-evidence.ts`, `trial-comment.ts`, `dependabot-tracker-timeline.ts`, `github-delivery.ts`, `observe-prs.ts`, `observed.ts`, `workflow-audit/audit.ts`, `cms-handoff/capture.ts`, `goal-reporting.ts`, `source-comparison-packet.ts`, `delivery-scratch.ts`, `readiness/failed-check-diagnosis.ts`, `covered-alert/observe.ts`, `offices.ts`, `delivery-subject.ts`, `observe-metadata-parks.ts`, `SessionBridge`, `config.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `read-only-stop.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09487179487179487 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `follow-up-tools.ts`, `publish-metadata.ts`, `.getEffect`, `reconcile-ci-diagnosis.ts`, `run-retrospective.ts`, `TicketJob`, `validation-recheck.ts`, `ref_node_util`, `metadata-recheck-cards.ts`, `deliveryInputSha256`, `hours-history.ts`, `backlog-status.ts`, `return-to-pickup.ts`, `currentAssignment`, `maintenance/maintenance.ts`, `.emit`, `stale-base-update.ts`, `GitHubDelivery`, `ref_node_sqlite`, `checkedProjectKey`, `Execute`, `cms-handoff/ledger.ts`, `marker-correction-task.ts`, `remove-candidate.ts`, `original-evidence.ts`, `outbox.ts`, `github-delivery.ts`, `current-outbox.ts`, `observed.ts`, `ref_node_crypto`, `pre-push-boundary.ts`, `release-marker-policy.ts`, `workflow-audit/audit.ts`, `trial-pr-edit.ts`, `metadata-admission.ts`, `verify-retirement.ts`, `delivery-retry.ts`, `Role`, `readiness/failed-check-diagnosis.ts`, `pr-metadata.ts`, `scheduled-work.ts`, `covered-alert/observe.ts`, `publish-pr.ts`, `metadata-context.ts`, `shared.ts`, `intent.ts`, `delivery-subject.ts`, `Engine`, `run-accounting.ts`, `activeEffectId`, `supplemental-assignment.ts`, `history-budget.ts`, `failed-native-archive.ts`, `accessibility-sources.ts`, `marker-correction.ts`, `draft-provenance.ts`, `source-review-evidence.ts`, `agents.ts`, `board-preflight.ts`, `sanitize`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `publish-metadata.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11264720942140297 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `publish-metadata.ts`, `owner-merged-stopped.ts`, `reconcile-ci-diagnosis.ts`, `assignment-poll-interval.ts`, `officeTime`, `run-retrospective.ts`, `resume-arrivals.ts`, `validation-recheck.ts`, `ref_node_util`, `call-scope.ts`, `metadata-recheck-cards.ts`, `deliveryInputSha256`, `it-specialist.ts`, `return-to-pickup.ts`, `App.tsx`, `paired-tests.ts`, `currentAssignment`, `maintenance/maintenance.ts`, `cto-collector.ts`, `HarnessRequest`, `stale-base-update.ts`, `GitHubDelivery`, `inspect.ts`, `Execute`, `marker-correction-task.ts`, `remove-candidate.ts`, `scheduled-captures.ts`, `scan.ts`, `original-evidence.ts`, `outbox.ts`, `trial-comment.ts`, `github-delivery.ts`, `observe-prs.ts`, `stopped-record.ts`, `digest`, `observed.ts`, `ref_node_crypto`, `workflow-audit/audit.ts`, `github-readiness.ts`, `metadata-admission.ts`, `verify-retirement.ts`, `coordination-pump.ts`, `scheduler.ts`, `delivery-retry.ts`, `Role`, `observe-reservations.ts`, `delivery-scratch.ts`, `readiness/failed-check-diagnosis.ts`, `pr-metadata.ts`, `scheduled-work.ts`, `covered-alert/observe.ts`, `publish-pr.ts`, `metadata-context.ts`, `shared.ts`, `backlog-promotion.ts`, `verified-ci-retry.ts`, `effect.ts`, `delivery-subject.ts`, `observe-metadata-parks.ts`, `jira-stage.ts`, `activeEffectId`, `supplemental-assignment.ts`, `history-budget.ts`, `dependencyEligibility`, `interrupted-work-recovery.ts`, `reconcileGitHubWrite`, `http/commands.ts`, `marker-correction.ts`, `draft-provenance.ts`, `agents.ts`, `board-preflight.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.033263510682865524 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06162026900218955 - nodes in this community are weakly interconnected._