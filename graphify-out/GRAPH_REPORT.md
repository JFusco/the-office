# Graph Report - the-office  (2026-12-30)

## Corpus Check
- 2057 files · ~955,273 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11473 nodes · 55137 edges · 212 communities (204 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1583 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e464a435`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- project-graphql.ts
- publish-pr.ts
- ref_react
- officeTime
- link-draft-issue.ts
- metadata-admission.ts
- process.ts
- record-trigger.ts
- resume-arrivals.ts
- observe-prs.ts
- deliveryInputSha256
- constellation-runtime.ts
- recovery-read-scope.ts
- index.ts
- metadata-recheck-cards.ts
- admit-repair-waits.ts
- handoff-admission.ts
- restart-writer.ts
- sanitize
- security.ts
- App.tsx
- outbox.ts
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- run-retrospective.ts
- display-check.ts
- .save
- readBoundedBytesNoFollowSync
- worker-runtime.ts
- EffectIntent
- Role
- resume-arrivals.ts
- assignment-poll.ts
- TicketJob
- activeEffectId
- ref_node_sqlite
- owned-artifact.ts
- ref_node_crypto
- owner-merged-stopped.ts
- intent.ts
- covered-alert/observe.ts
- trial-pr-edit.ts
- incidents.ts
- scheduled-captures.ts
- offices.ts
- identity-runtime.ts
- cx
- admit-improvement.ts
- Outbox.tsx
- config.ts
- credential-spans.ts
- stopped-record.ts
- accessibility-sources.ts
- knowledge.ts
- holdReason
- maintenance/maintenance.ts
- on-merge-sync.cjs
- cms-handoff/capture.ts
- blocker-followups.ts
- pre-push-boundary.ts
- brain/brain-maintenance.ts
- source-review-evidence.ts
- ticket-stage-runner.ts
- jira-time.ts
- provider-observation.ts
- accept-stage-result.ts
- time-scope.ts
- coordination.ts
- scheduler.ts
- hasUncertainEffects
- authorization.ts
- observe-reservations.ts
- run.ts
- work.ts
- assignment-prompt.ts
- original-git.ts
- scheduled-work.ts
- write-boundary.ts
- ref_node_url
- scan.ts
- dependency-bots/adopt.ts
- promotion-pr.ts
- Ticket
- track-alerts.ts
- .transaction
- bot-redo/reconcile.ts
- read-only-stop.ts
- delivery-task.ts
- CommandFailure
- board-write.ts
- qa-diagnostics.ts
- app-config.ts
- quota-writer-attribution.ts
- common.cjs
- unsent-time.ts
- projects.ts
- proof-comment.ts
- cms-handoff/selection.ts
- case-results.ts
- notifications.ts
- useOfficePreferences.ts
- state-parts.ts
- handsOff
- release-identity.ts
- intake-owner.ts
- failed-native-files.ts
- time-readback.ts
- github-check-selection.ts
- snapshot-stores.ts
- sign-in-unpark.ts
- classify-marked-commits.ts
- automation-merge.ts
- deploy-command.ts
- ref_node_child_process
- service-health.ts
- Store
- action-facts.ts
- workflow-audit/audit.ts
- merge-wiki-sync.cjs
- enrollment-gate.ts
- daily-cto.ts
- retire-bot-closed-pr.ts
- workflow-log/capture.ts
- observe-github-merges.ts
- run-accounting.ts
- close-office-improvement.ts
- RecoveryReadEvidence
- audit-plan-candidates.cjs
- agents.ts
- metadata-park-words.ts
- shared.ts
- incident-command.ts
- transport.ts
- TelemetryPanel.tsx
- retry-publication.ts
- session-context-client.ts
- push-credentials.ts
- compare-handoffs.ts
- npm-proof.ts
- session-bridge.ts
- schema-refusal.ts
- hours-history.ts
- cost-ledger.ts
- archive-plan.cjs
- continue-ownership-read.ts
- store/effects.ts
- features.ts
- session-context-file.ts
- engine.ts
- currentAssignment
- pre-tool-vendor-readback.ts
- harness-baseline.ts
- retire-backlogged.ts
- JiraWorklogTransport
- Coordinator
- pr-observation-graphql.ts
- routing.cjs
- provider-evidence.ts
- wiki-graph.cjs
- plans.cjs
- spawn-command.ts
- validate_wiki_pr_body.cjs
- session-context-file.ts
- refresh-issue-state.cjs
- supplemental-assignment.ts
- QuotaObservations
- cms-handoff/ledger.ts
- recorded-gh-command.ts
- live-reach.ts
- session-scope.ts
- marker-correction.ts
- remove-candidate.ts
- source-review-boundary.ts
- office-authors.ts
- it-request.ts
- conversations/conversations.ts
- trial-comment.ts
- telemetry/report.ts
- original-cache.ts
- github-delivery.ts
- routing.ts
- Execute
- CheckoutMismatch
- publisher-wait.ts
- observed.ts
- reconcile-merges.cjs
- source-comparison-packet.ts
- release-marker-policy.ts
- checkedProjectKey
- controller-runtime.ts
- operator-restart.ts
- github.ts
- OfficeConfigView.tsx
- detail-html.cjs
- retired-links.cjs
- HistoryRefusal
- redactEvidence
- unit-test-scope.mjs
- validate_pr_body.cjs
- extract-worker.mjs
- restoreInPlace
- extract-worker.mjs
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 811 edges
2. `TicketJob` - 498 edges
3. `digest()` - 444 edges
4. `GitHubDelivery` - 273 edges
5. `command()` - 219 edges
6. `holdReason()` - 214 edges
7. `currentAssignment()` - 208 edges
8. `workKey()` - 174 edges
9. `StageResult` - 165 edges
10. `OfficeSnapshot` - 162 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `DeliverySlot` --references--> `Role`  [EXTRACTED]
  server/office/projects.ts → src/shared.ts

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

## Communities (212 total, 8 thin omitted)

### Community 0 - "project-graphql.ts"
Cohesion: 0.06
Nodes (87): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+79 more)

### Community 1 - "publish-pr.ts"
Cohesion: 0.09
Nodes (57): retryRead(), matchesAttestedWrite(), CLOSING_LINK_QUERY, queueCorrectedMetadata(), readCorrection(), selection, sha, unpublished() (+49 more)

### Community 2 - "ref_react"
Cohesion: 0.06
Nodes (68): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown (+60 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (137): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+129 more)

### Community 4 - "link-draft-issue.ts"
Cohesion: 0.10
Nodes (36): cardStatusFrom(), attestedCloseoutCards(), AttestedCloseoutWait, harnessCloseout(), verifyMergeActions(), verifiedSuccessorForCloseout(), runHarnessStage(), harnessStageResult() (+28 more)

### Community 5 - "metadata-admission.ts"
Cohesion: 0.06
Nodes (91): reviewedDescription(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), verifyAttestedPostWrite(), attestedDescriptionProof(), attestedMetadataAdvisories() (+83 more)

### Community 6 - "process.ts"
Cohesion: 0.06
Nodes (38): [id, job, ...extra], project, commit, comparison, sha, Result, BrainStatusSchema, identity (+30 more)

### Community 7 - "record-trigger.ts"
Cohesion: 0.08
Nodes (71): bindLegacyRetries(), LEGACY_LIMIT, isBlocking(), recordLearningOpportunity(), baselined(), baselineLearning(), currentTerminalCandidates(), LEARNING_BASELINES (+63 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (103): writerOutbox(), jiraQueueProgress(), nextStage(), compareDeliveryJobs(), DeliveryProgress, deliveryRoles, JiraQueueProgress, TicketProgress (+95 more)

### Community 9 - "observe-prs.ts"
Cohesion: 0.11
Nodes (36): resumeProviderReviews(), observe(), checksReadAgain(), inspectTarget(), oid(), proveAdvance(), publisherBase(), publisherReviewStart() (+28 more)

### Community 10 - "deliveryInputSha256"
Cohesion: 0.05
Nodes (118): assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), recoverCompletedQuota(), reviewedImplementer(), assertRecoveredImplementationApproach(), quotaWriterReview(), verifyQuotaWriterReview() (+110 more)

### Community 11 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (40): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+32 more)

### Community 12 - "recovery-read-scope.ts"
Cohesion: 0.03
Nodes (112): openPullInventory(), boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows() (+104 more)

### Community 13 - "index.ts"
Cohesion: 0.04
Nodes (67): alertScanHealth(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+59 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (89): AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+81 more)

### Community 15 - "admit-repair-waits.ts"
Cohesion: 0.10
Nodes (25): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered (+17 more)

### Community 16 - "handoff-admission.ts"
Cohesion: 0.07
Nodes (66): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+58 more)

### Community 17 - "restart-writer.ts"
Cohesion: 0.13
Nodes (32): quotaEffects(), readQuotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+24 more)

### Community 18 - "sanitize"
Cohesion: 0.08
Nodes (42): archiveOldReports(), RETAINED_REPORTS, attemptKnowledge(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+34 more)

### Community 19 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 20 - "App.tsx"
Cohesion: 0.05
Nodes (77): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf() (+69 more)

### Community 21 - "outbox.ts"
Cohesion: 0.07
Nodes (44): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+36 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.08
Nodes (49): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+41 more)

### Community 23 - "index.tsx"
Cohesion: 0.06
Nodes (83): filingGap(), lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+75 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.06
Nodes (85): MergeNotifications, reconcileNoticeConfirmations(), settleNotLanded(), assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder() (+77 more)

### Community 25 - "deploy.ts"
Cohesion: 0.08
Nodes (52): abandon(), advance(), DeployContext, DeployTimings, deploy(), exclusively(), unfinishedDeployments(), DEPLOY_STEPS (+44 more)

### Community 26 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (94): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), BrainOverlap (+86 more)

### Community 27 - "display-check.ts"
Cohesion: 0.06
Nodes (74): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+66 more)

### Community 28 - ".save"
Cohesion: 0.10
Nodes (49): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+41 more)

### Community 29 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (57): INVENTORY_FILE, deployLockPath(), restoreInventory(), approvedReview(), approvedTargets(), checked(), digest, document (+49 more)

### Community 30 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (37): candidateWorkspaceEnvironment(), LOCAL_BINDINGS, CODEX_DEFAULTS, CODEX_EFFORTS, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+29 more)

### Community 31 - "EffectIntent"
Cohesion: 0.05
Nodes (55): Write, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign (+47 more)

### Community 32 - "Role"
Cohesion: 0.08
Nodes (43): label(), personaContext(), Experience, TeamView, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId (+35 more)

### Community 33 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (66): canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+58 more)

### Community 34 - "assignment-poll.ts"
Cohesion: 0.09
Nodes (42): cleanupDeliveryScratch(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), adoptDependencyBot() (+34 more)

### Community 35 - "TicketJob"
Cohesion: 0.03
Nodes (187): recoverCTOInput(), readBoundRecovery(), readBoundResult(), inspect(), expiredRefusal(), originalQuotaReceipts(), readWriterReceipts(), read() (+179 more)

### Community 36 - "activeEffectId"
Cohesion: 0.09
Nodes (57): recheckBasePreflight(), Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane(), cardsAtStatus() (+49 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (67): assessmentSubject(), originalWriter(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity() (+59 more)

### Community 38 - "owned-artifact.ts"
Cohesion: 0.16
Nodes (20): savedStageCompletion(), acceptedCheckpointResult(), BoundedBytes, done(), readBoundedNoFollowSync(), readOwnedSessionArtifact(), reasonOf(), contractCli() (+12 more)

### Community 39 - "ref_node_crypto"
Cohesion: 0.10
Nodes (31): packedConsumerPnpmRepair(), sha256(), assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), CoverageState (+23 more)

### Community 40 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 41 - "intent.ts"
Cohesion: 0.13
Nodes (25): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+17 more)

### Community 42 - "covered-alert/observe.ts"
Cohesion: 0.15
Nodes (32): OwnerCloseoutBoard, assessOriginal(), privatePath(), coveredEffects(), matchesCoveredCloseIntent(), HistorySource, landedFix(), observeCoveredAlert() (+24 more)

### Community 43 - "trial-pr-edit.ts"
Cohesion: 0.10
Nodes (37): bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive, Revision (+29 more)

### Community 44 - "incidents.ts"
Cohesion: 0.08
Nodes (51): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), digest(), incidentId() (+43 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (51): admissionBlocker(), automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+43 more)

### Community 46 - "offices.ts"
Cohesion: 0.07
Nodes (20): ConversationRetry, reconcileConversation(), QuestionNotifications, LANES, connectInitiative(), leadershipContext(), knowledgeEntries(), CONSOLIDATED (+12 more)

### Community 47 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (24): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+16 more)

### Community 48 - "cx"
Cohesion: 0.08
Nodes (63): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+55 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (65): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+57 more)

### Community 50 - "Outbox.tsx"
Cohesion: 0.05
Nodes (59): coherentSendReceipt(), Receipt, matchesDeliveryVisit(), checkpointWorkHistory(), runStatusLabels, ConversationDraft, handoffStatusLabel, DAYS (+51 more)

### Community 51 - "config.ts"
Cohesion: 0.12
Nodes (56): commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement() (+48 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.06
Nodes (74): capabilityBlockedReviews(), latestReviews(), matchingAdoptionDelivery(), decidedFor(), boundedEvidence(), expectedWait(), StopFacts, fingerprint() (+66 more)

### Community 54 - "accessibility-sources.ts"
Cohesion: 0.13
Nodes (28): disqualifiedPlacements, initialBacklogStatus(), defaultPickupStatus(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding (+20 more)

### Community 55 - "knowledge.ts"
Cohesion: 0.07
Nodes (45): brainMaintenance(), PUBLICATION_EVIDENCE, learningMetrics(), learningSignals(), Binding, clip(), MISSED_QUERY_LIMIT, missedQueries() (+37 more)

### Community 56 - "holdReason"
Cohesion: 0.03
Nodes (135): unresolvedVerification(), AdoptionBinding, partialLocalCleanupCandidate(), partialLocalCleanupKey(), continuationScope(), continuationWorktree(), continuationGuard(), brainImplementationCandidate() (+127 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (45): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+37 more)

### Community 58 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (57): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+49 more)

### Community 60 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (45): acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+37 more)

### Community 61 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 62 - "brain/brain-maintenance.ts"
Cohesion: 0.12
Nodes (21): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+13 more)

### Community 63 - "source-review-evidence.ts"
Cohesion: 0.05
Nodes (91): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), IssueEvidence, issueLines() (+83 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (91): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), reroute(), stageNeeded(), jiraRepairable() (+83 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): twgProfile(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+29 more)

### Community 66 - "provider-observation.ts"
Cohesion: 0.10
Nodes (33): nextAttemptAt(), az(), correlatedBuild(), consecutiveReadOnlyStops(), dueRetry(), leftToPerson, miss(), misses() (+25 more)

### Community 67 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (111): currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+103 more)

### Community 68 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 69 - "coordination.ts"
Cohesion: 0.08
Nodes (57): ATTEMPT_DELAYS_MS, implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+49 more)

### Community 70 - "scheduler.ts"
Cohesion: 0.15
Nodes (15): stageRole(), OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 71 - "hasUncertainEffects"
Cohesion: 0.05
Nodes (104): currentOutbox(), basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+96 more)

### Community 72 - "authorization.ts"
Cohesion: 0.07
Nodes (84): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+76 more)

### Community 73 - "observe-reservations.ts"
Cohesion: 0.06
Nodes (81): material(), reservationOutbox(), failedTargetRun(), failing, passing, PushEvidence, PushResult, targetPush() (+73 more)

### Community 74 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 75 - "work.ts"
Cohesion: 0.05
Nodes (63): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+55 more)

### Community 76 - "assignment-prompt.ts"
Cohesion: 0.15
Nodes (16): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), contextPacket() (+8 more)

### Community 77 - "original-git.ts"
Cohesion: 0.14
Nodes (36): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+28 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (56): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), dueSlackReread(), rereadUncertainSlack() (+48 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.11
Nodes (26): GitHubAppConfig, AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS (+18 more)

### Community 80 - "ref_node_url"
Cohesion: 0.13
Nodes (13): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), file, folder, logs (+5 more)

### Community 81 - "scan.ts"
Cohesion: 0.05
Nodes (88): checkProvenance(), carry(), Source, Checks, ChecksForHead, labels, Observation, observations() (+80 more)

### Community 82 - "dependency-bots/adopt.ts"
Cohesion: 0.06
Nodes (84): coveredIssueReadback(), closure(), comment(), coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle() (+76 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 84 - "Ticket"
Cohesion: 0.09
Nodes (36): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+28 more)

### Community 85 - "track-alerts.ts"
Cohesion: 0.09
Nodes (34): AlertContext, BACKLOG_PROMOTION, promotionBase(), promotionEffects(), Attempt, beginAlertScan(), History, observations (+26 more)

### Community 86 - ".transaction"
Cohesion: 0.06
Nodes (68): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+60 more)

### Community 87 - "bot-redo/reconcile.ts"
Cohesion: 0.08
Nodes (67): maintenanceCandidate(), accountedWrite(), publishedHead(), sha(), REBASE, rebaseArgs(), rebaseComment(), belongsTo() (+59 more)

### Community 88 - "read-only-stop.ts"
Cohesion: 0.06
Nodes (59): intakeMembership(), jiraReadbackPrompt(), jiraTransitionPrompt(), plainResume(), readbackDispatchGuidance(), historicalQAInterruptions(), ticketHistory(), capacityInterruptedRun() (+51 more)

### Community 89 - "delivery-task.ts"
Cohesion: 0.21
Nodes (13): scratchInstructions(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), compactSteps() (+5 more)

### Community 90 - "CommandFailure"
Cohesion: 0.23
Nodes (11): HarnessControl, withHarnessWork(), Outcome, PairedControl, pairedStage, withPairedWork(), exitFailure(), CommandFailure (+3 more)

### Community 91 - "board-write.ts"
Cohesion: 0.11
Nodes (48): assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold, CheckoutSource, CurrentOwner, recordCheckoutHold(), checkCompetingCheckout() (+40 more)

### Community 92 - "qa-diagnostics.ts"
Cohesion: 0.26
Nodes (13): Check, qaCommand(), completePrefix(), diagnosticOutput(), passingCaseLines(), qaTestReceipt(), qaTranscript(), RecordInput (+5 more)

### Community 93 - "app-config.ts"
Cohesion: 0.30
Nodes (15): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+7 more)

### Community 94 - "quota-writer-attribution.ts"
Cohesion: 0.14
Nodes (22): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+14 more)

### Community 95 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 96 - "unsent-time.ts"
Cohesion: 0.18
Nodes (21): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Board, boardHours(), coverageSeconds(), fullReceipt() (+13 more)

### Community 97 - "projects.ts"
Cohesion: 0.05
Nodes (72): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), escaped() (+64 more)

### Community 98 - "proof-comment.ts"
Cohesion: 0.47
Nodes (11): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+3 more)

### Community 99 - "cms-handoff/selection.ts"
Cohesion: 0.33
Nodes (7): cmsHandoffCommand(), cmsHandoffAction, cmsHandoffSelection(), flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 100 - "case-results.ts"
Cohesion: 0.21
Nodes (11): ancestry, deferred, nodeCases(), observedCases(), pass, plan, position, success (+3 more)

### Community 101 - "notifications.ts"
Cohesion: 0.04
Nodes (62): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+54 more)

### Community 102 - "useOfficePreferences.ts"
Cohesion: 0.06
Nodes (28): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, releaseSoundEvents, themeColor (+20 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 104 - "handsOff"
Cohesion: 0.05
Nodes (114): refreshBacklogPromotionOutbox(), currentCheckoutOwner(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), intakeControls() (+106 more)

### Community 105 - "release-identity.ts"
Cohesion: 0.08
Nodes (46): runningRevision(), runningRevision(), DATA, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+38 more)

### Community 106 - "intake-owner.ts"
Cohesion: 0.38
Nodes (8): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), maintenanceSuperseded()

### Community 107 - "failed-native-files.ts"
Cohesion: 0.09
Nodes (27): projectById(), author, card, checkout, comment, commit, failedNativeFiles(), failure (+19 more)

### Community 108 - "time-readback.ts"
Cohesion: 0.09
Nodes (31): Attempt, correctionAttempted(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts() (+23 more)

### Community 109 - "github-check-selection.ts"
Cohesion: 0.06
Nodes (72): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+64 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (22): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+14 more)

### Community 112 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (32): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+24 more)

### Community 113 - "automation-merge.ts"
Cohesion: 0.15
Nodes (41): majorBranch(), shown(), assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), guardBoardMerge(), automationMergePolicy(), observeAutomationMerge() (+33 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.07
Nodes (61): Body, DeploymentFenceState, fenceTokenDigest(), CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin() (+53 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 116 - "service-health.ts"
Cohesion: 0.06
Nodes (44): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), args, expired, historical, historicalSlackDisplay, reading() (+36 more)

### Community 117 - "Store"
Cohesion: 0.03
Nodes (207): outputs, actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, hash (+199 more)

### Community 118 - "action-facts.ts"
Cohesion: 0.11
Nodes (20): planningRejection(), rejectedDecision(), ActionFact, ActionStores, currentContract(), finding(), readback, Source (+12 more)

### Community 119 - "workflow-audit/audit.ts"
Cohesion: 0.13
Nodes (26): attemptReads(), auditStoppedWorkflow(), input, number, Packet, RunRead, runRead(), graphifyDefinition() (+18 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "enrollment-gate.ts"
Cohesion: 0.17
Nodes (24): approvedDelivery(), bindDelivery(), featureEffectGate(), discoveryPrompt(), planPrompt(), bindFeature(), currentApproval(), featureGate() (+16 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.03
Nodes (90): deliveryMetrics(), median(), expireLearningPackets(), packetReferences(), expireLessons(), expiring(), graduateLessons(), graduating() (+82 more)

### Community 123 - "retire-bot-closed-pr.ts"
Cohesion: 0.36
Nodes (8): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES

### Community 124 - "workflow-log/capture.ts"
Cohesion: 0.11
Nodes (27): supportedGh, checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant() (+19 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "run-accounting.ts"
Cohesion: 0.06
Nodes (53): BoundedRead, readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout (+45 more)

### Community 127 - "close-office-improvement.ts"
Cohesion: 0.17
Nodes (20): displayDescendant(), inHistoryOf(), regression(), FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY (+12 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "agents.ts"
Cohesion: 0.04
Nodes (81): followupReadOnly(), ctoChatPrompt(), jiraChatPrompt(), HISTORY_RULE, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE (+73 more)

### Community 131 - "metadata-park-words.ts"
Cohesion: 0.44
Nodes (8): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence()

### Community 132 - "shared.ts"
Cohesion: 0.07
Nodes (48): OwnerStepItem, ownerStepItems(), signIn(), itChatPrompt(), DISCUSSION_OWNERSHIP, READABLE_REPLY, assignmentDiagnostics(), diagnosticContext() (+40 more)

### Community 133 - "incident-command.ts"
Cohesion: 0.32
Nodes (7): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), SubjectFix

### Community 134 - "transport.ts"
Cohesion: 0.19
Nodes (12): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, captureWorkflowLog(), writerGap(), config(), ghLaunchProfile() (+4 more)

### Community 135 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (43): args, build, buildDisplay, confirmed, TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable() (+35 more)

### Community 136 - "retry-publication.ts"
Cohesion: 0.17
Nodes (11): shaPattern, Attempt, commit, date, files, id, pull, ref (+3 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.10
Nodes (21): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, InventoryScan, ContextThread, contextThread(), postedProjects() (+13 more)

### Community 138 - "push-credentials.ts"
Cohesion: 0.32
Nodes (10): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+2 more)

### Community 139 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 140 - "npm-proof.ts"
Cohesion: 0.33
Nodes (3): Fetch, NpmPublication, statementSchema

### Community 141 - "session-bridge.ts"
Cohesion: 0.11
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 142 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 143 - "hours-history.ts"
Cohesion: 0.17
Nodes (22): OPERATOR_LOGIN, Finding, spentHours(), ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt (+14 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): NOT_LANDED_SETTLE_MS, captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress() (+23 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "continue-ownership-read.ts"
Cohesion: 0.17
Nodes (18): OwnershipRead, continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource() (+10 more)

### Community 147 - "store/effects.ts"
Cohesion: 0.15
Nodes (20): CommentReceipt, botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), prEditProofRefusal(), AppTrialResult (+12 more)

### Community 148 - "features.ts"
Cohesion: 0.08
Nodes (42): featureItemComplete(), reconcileFeatureCompletion(), normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff (+34 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "engine.ts"
Cohesion: 0.08
Nodes (12): noQuotaHold, ResumeProject, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), drainMaintenance() (+4 more)

### Community 151 - "currentAssignment"
Cohesion: 0.06
Nodes (81): readAttestedLeadResult(), restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionClaim(), blockedBoardEpisodeId(), blockedBoardHistory(), blockedBoardId(), completedBaseRequestClaim() (+73 more)

### Community 152 - "pre-tool-vendor-readback.ts"
Cohesion: 0.09
Nodes (43): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+35 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 154 - "retire-backlogged.ts"
Cohesion: 0.11
Nodes (32): initialBacklog(), initialManualStart(), recordCandidateCleanup(), cleanOne(), eligible(), next, pending, terminal() (+24 more)

### Community 156 - "Coordinator"
Cohesion: 0.05
Nodes (19): PICKUP_CHAT, PickupSchema, savePickup(), TRIAGE_CHAT, coordination(), Coordinator, PollCadence, PollCadenceHistory (+11 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (54): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody() (+46 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "provider-evidence.ts"
Cohesion: 0.10
Nodes (24): attemptObservation(), resolveRetainedJobs(), checkoutObservation(), contents, inspectedGraphifyCheckout(), within(), workflow, attemptJobs() (+16 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.11
Nodes (25): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+17 more)

### Community 163 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 164 - "session-context-file.ts"
Cohesion: 0.18
Nodes (17): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+9 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 166 - "supplemental-assignment.ts"
Cohesion: 0.12
Nodes (50): automationEffectsRefusal(), UnresolvedAutomationWrites, assessMajor(), Candidate, majorEvidence(), majorNext(), majorSeal(), Step (+42 more)

### Community 167 - "QuotaObservations"
Cohesion: 0.18
Nodes (4): QuotaAttribution, codexUsage(), QuotaObservations, QuotaWriterProof

### Community 168 - "cms-handoff/ledger.ts"
Cohesion: 0.11
Nodes (24): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject() (+16 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "marker-correction.ts"
Cohesion: 0.07
Nodes (70): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+62 more)

### Community 173 - "remove-candidate.ts"
Cohesion: 0.12
Nodes (33): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), Execute (+25 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.20
Nodes (17): sourceGap, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget() (+9 more)

### Community 175 - "office-authors.ts"
Cohesion: 0.08
Nodes (52): ActiveEntry, RollbackEntry, RouteEntry, githubIdentity(), appSelected(), discoveredAuthor(), discoveryAuthors(), expectedAuthor() (+44 more)

### Community 176 - "it-request.ts"
Cohesion: 0.16
Nodes (36): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), decisionHistory(), existingItHandoff(), queueItHandoff(), recoverItHandoff() (+28 more)

### Community 177 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (57): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+49 more)

### Community 178 - "trial-comment.ts"
Cohesion: 0.10
Nodes (45): ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), QualifyEntry, assertSavedTrial(), isTrialWriter() (+37 more)

### Community 179 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 180 - "original-cache.ts"
Cohesion: 0.22
Nodes (11): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), logArchiveLimit, WorkflowAuditTransport, descriptorEnd(), validExtraFields() (+3 more)

### Community 181 - "github-delivery.ts"
Cohesion: 0.03
Nodes (154): BasePreflightBoardRetry, removeAdoptedClone(), file, run, runs, safeComparison(), sha, time (+146 more)

### Community 182 - "routing.ts"
Cohesion: 0.11
Nodes (30): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription(), Subscription (+22 more)

### Community 183 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 186 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 187 - "observed.ts"
Cohesion: 0.05
Nodes (87): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), officeKnowledgeSnapshot(), lessonInProject(), retainLesson() (+79 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "checkedProjectKey"
Cohesion: 0.04
Nodes (113): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), attemptedFiling(), AssignmentHints, assignmentQuery(), common, problems (+105 more)

### Community 193 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (17): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), DEPLOY_PROJECT (+9 more)

### Community 194 - "operator-restart.ts"
Cohesion: 0.22
Nodes (15): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), Execute (+7 more)

### Community 195 - "github.ts"
Cohesion: 0.09
Nodes (29): GitHubMonitor, responseBody(), boardStatusIdentity(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE (+21 more)

### Community 197 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 198 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 207 - "HistoryRefusal"
Cohesion: 0.08
Nodes (55): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+47 more)

### Community 208 - "redactEvidence"
Cohesion: 0.10
Nodes (24): lastFailedMailCheck(), lastMailCheckOutcome(), mailboxFreeze(), observeProjects(), OfficeObservation, Projected, AWS_KEY_ID, JSON_WEB_TOKEN (+16 more)

### Community 209 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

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

- **Why does `Store` connect `Store` to `project-graphql.ts`, `publish-pr.ts`, `link-draft-issue.ts`, `metadata-admission.ts`, `process.ts`, `record-trigger.ts`, `resume-arrivals.ts`, `observe-prs.ts`, `deliveryInputSha256`, `index.ts`, `metadata-recheck-cards.ts`, `admit-repair-waits.ts`, `handoff-admission.ts`, `restart-writer.ts`, `sanitize`, `incidents/routes.ts`, `ref_node_fs`, `run-retrospective.ts`, `.save`, `worker-runtime.ts`, `EffectIntent`, `resume-arrivals.ts`, `assignment-poll.ts`, `TicketJob`, `activeEffectId`, `ref_node_sqlite`, `owned-artifact.ts`, `ref_node_crypto`, `owner-merged-stopped.ts`, `intent.ts`, `covered-alert/observe.ts`, `trial-pr-edit.ts`, `scheduled-captures.ts`, `offices.ts`, `identity-runtime.ts`, `admit-improvement.ts`, `config.ts`, `stopped-record.ts`, `accessibility-sources.ts`, `knowledge.ts`, `holdReason`, `maintenance/maintenance.ts`, `cms-handoff/capture.ts`, `blocker-followups.ts`, `brain/brain-maintenance.ts`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `provider-observation.ts`, `accept-stage-result.ts`, `time-scope.ts`, `coordination.ts`, `scheduler.ts`, `hasUncertainEffects`, `authorization.ts`, `observe-reservations.ts`, `run.ts`, `work.ts`, `assignment-prompt.ts`, `original-git.ts`, `scheduled-work.ts`, `write-boundary.ts`, `dependency-bots/adopt.ts`, `promotion-pr.ts`, `Ticket`, `track-alerts.ts`, `.transaction`, `bot-redo/reconcile.ts`, `read-only-stop.ts`, `delivery-task.ts`, `CommandFailure`, `board-write.ts`, `unsent-time.ts`, `proof-comment.ts`, `notifications.ts`, `state-parts.ts`, `handsOff`, `intake-owner.ts`, `failed-native-files.ts`, `time-readback.ts`, `github-check-selection.ts`, `sign-in-unpark.ts`, `classify-marked-commits.ts`, `automation-merge.ts`, `service-health.ts`, `action-facts.ts`, `workflow-audit/audit.ts`, `enrollment-gate.ts`, `daily-cto.ts`, `workflow-log/capture.ts`, `observe-github-merges.ts`, `run-accounting.ts`, `close-office-improvement.ts`, `agents.ts`, `shared.ts`, `TelemetryPanel.tsx`, `push-credentials.ts`, `session-bridge.ts`, `hours-history.ts`, `cost-ledger.ts`, `continue-ownership-read.ts`, `store/effects.ts`, `features.ts`, `engine.ts`, `currentAssignment`, `pre-tool-vendor-readback.ts`, `retire-backlogged.ts`, `Coordinator`, `pr-observation-graphql.ts`, `supplemental-assignment.ts`, `QuotaObservations`, `cms-handoff/ledger.ts`, `marker-correction.ts`, `remove-candidate.ts`, `source-review-boundary.ts`, `office-authors.ts`, `it-request.ts`, `conversations/conversations.ts`, `trial-comment.ts`, `github-delivery.ts`, `routing.ts`, `Execute`, `observed.ts`, `source-comparison-packet.ts`, `checkedProjectKey`, `controller-runtime.ts`, `github.ts`, `HistoryRefusal`, `redactEvidence`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06132588107436734 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `project-graphql.ts`, `publish-pr.ts`, `officeTime`, `link-draft-issue.ts`, `metadata-admission.ts`, `shared.ts`, `record-trigger.ts`, `resume-arrivals.ts`, `observe-prs.ts`, `deliveryInputSha256`, `process.ts`, `recovery-read-scope.ts`, `metadata-recheck-cards.ts`, `restart-writer.ts`, `outbox.ts`, `currentAssignment`, `retire-backlogged.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `assignment-poll.ts`, `activeEffectId`, `supplemental-assignment.ts`, `QuotaObservations`, `owner-merged-stopped.ts`, `covered-alert/observe.ts`, `marker-correction.ts`, `remove-candidate.ts`, `Outbox.tsx`, `github-delivery.ts`, `stopped-record.ts`, `routing.ts`, `holdReason`, `checkedProjectKey`, `operator-restart.ts`, `accept-stage-result.ts`, `coordination.ts`, `scheduler.ts`, `hasUncertainEffects`, `authorization.ts`, `observe-reservations.ts`, `original-git.ts`, `scheduled-work.ts`, `HistoryRefusal`, `scan.ts`, `dependency-bots/adopt.ts`, `track-alerts.ts`, `bot-redo/reconcile.ts`, `delivery-task.ts`, `CommandFailure`, `board-write.ts`, `proof-comment.ts`, `notifications.ts`, `handsOff`, `github-check-selection.ts`, `sign-in-unpark.ts`, `automation-merge.ts`, `service-health.ts`, `Store`, `action-facts.ts`, `workflow-audit/audit.ts`, `enrollment-gate.ts`, `daily-cto.ts`, `retire-bot-closed-pr.ts`, `workflow-log/capture.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `publish-pr.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09193438140806562 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `TicketJob` to `project-graphql.ts`, `publish-pr.ts`, `metadata-admission.ts`, `deliveryInputSha256`, `metadata-recheck-cards.ts`, `handoff-admission.ts`, `continue-ownership-read.ts`, `outbox.ts`, `currentAssignment`, `pre-tool-vendor-readback.ts`, `worker-runtime.ts`, `assignment-poll.ts`, `ref_node_sqlite`, `supplemental-assignment.ts`, `QuotaObservations`, `cms-handoff/ledger.ts`, `intent.ts`, `covered-alert/observe.ts`, `trial-pr-edit.ts`, `marker-correction.ts`, `remove-candidate.ts`, `conversations/conversations.ts`, `github-delivery.ts`, `holdReason`, `observed.ts`, `release-marker-policy.ts`, `source-review-evidence.ts`, `operator-restart.ts`, `accept-stage-result.ts`, `hasUncertainEffects`, `authorization.ts`, `scheduled-work.ts`, `dependency-bots/adopt.ts`, `quota-writer-attribution.ts`, `failed-native-files.ts`, `github-check-selection.ts`, `automation-merge.ts`, `Store`, `workflow-audit/audit.ts`, `run-accounting.ts`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `ref_react` be split into smaller, more focused modules?**
  _Cohesion score 0.05549450549450549 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05153474358169607 - nodes in this community are weakly interconnected._