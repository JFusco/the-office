# Graph Report - the-office  (2026-12-30)

## Corpus Check
- 2065 files · ~962,441 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11528 nodes · 55531 edges · 225 communities (217 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1583 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `70e1cb4e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- project-graphql.ts
- digest
- MapView.tsx
- officeTime
- publish-pr.ts
- Conversation.tsx
- ref_zod
- run-retrospective.ts
- resume-arrivals.ts
- github-delivery.ts
- github-context.ts
- recovery-read-scope.ts
- call-scope.ts
- index.ts
- metadata-recheck-cards.ts
- redactEvidence
- blocker-followups.ts
- restart-writer.ts
- OfficeProject
- credential-spans.ts
- App.tsx
- vendor-readback-action.ts
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- retrospective-facts.ts
- display-check.ts
- .save
- readBoundedBytesNoFollowSync
- worker-runtime.ts
- EffectIntent
- PeoplePanel.tsx
- resume-arrivals.ts
- assignment-poll.ts
- currentAssignment
- lesson-issue-ready.ts
- ref_node_sqlite
- knowledge.ts
- ref_node_crypto
- records.ts
- intent.ts
- prewriter.ts
- rate-limit-samples.ts
- incidents.ts
- scheduled-captures.ts
- Offices
- identity-runtime.ts
- cx
- checkedProjectKey
- OfficeSnapshot
- private-recovery.ts
- credential-spans.ts
- stopped-record.ts
- maintenance/source-recheck.ts
- weekly-rollup.ts
- Store
- accessibility-sources.ts
- on-merge-sync.cjs
- cms-handoff/capture.ts
- investigations/ledger.ts
- pre-push-boundary.ts
- bot-redo/reconcile.ts
- source-review-evidence.ts
- ticket-stage-runner.ts
- jira-time.ts
- github-workflows.ts
- TicketJob
- time-scope.ts
- writer-admission.ts
- scheduler.ts
- delivery-retry.ts
- authorization.ts
- dependency-bots/adopt.ts
- run.ts
- judge-resumes.ts
- assignment-prompt.ts
- original-git.ts
- scheduled-work.ts
- write-boundary.ts
- unit-test-scope.mjs
- scan.ts
- tracking-issue.ts
- promotion-pr.ts
- command
- readRepo
- store/effects.ts
- admit-improvement.ts
- brain/brain-maintenance.ts
- stage-result-schema.ts
- goal-reporting.ts
- backlog-promotion.ts
- qa-command.ts
- read-only-stop.ts
- source-scan-archive.ts
- .transaction
- unsent-time.ts
- projects.ts
- .getEffect
- .emit
- coordination.ts
- notifications.ts
- preferences-store.ts
- state-parts.ts
- linked-pickup.ts
- deploy-plan.ts
- writerSuccessor
- failed-native-archive.ts
- private-draft.ts
- trial-packet.ts
- snapshot-stores.ts
- sign-in-unpark.ts
- classify-marked-commits.ts
- quota-writer-attribution.ts
- deploy-command.ts
- ref_node_child_process
- service-health.ts
- original-evidence.ts
- action-facts.ts
- telemetry.ts
- merge-wiki-sync.cjs
- scheduled-features.ts
- daily-cto.ts
- timed-statements.ts
- transport.ts
- observe-github-merges.ts
- run-accounting.ts
- conversations/conversations.ts
- RecoveryReadEvidence
- audit-plan-candidates.cjs
- agents.ts
- app-config.ts
- ITDeskBlockers.tsx
- incident-command.ts
- useLiveTiming.ts
- TelemetryPanel.tsx
- retry-publication.ts
- session-context-client.ts
- dependabot-tracker-timeline.ts
- compare-handoffs.ts
- link-draft-issue.ts
- session-bridge.ts
- dates.cjs
- hours-history.ts
- cost-ledger.ts
- archive-plan.cjs
- work.ts
- observe-metadata-patch.ts
- features.ts
- session-context-file.ts
- call-ledger.ts
- board-preflight.ts
- pre-tool-vendor-readback.ts
- harness-baseline.ts
- shared.ts
- ref_node_sqlite
- poll-timings.ts
- github.ts
- routing.cjs
- workflow-audit/audit.ts
- wiki-graph.cjs
- plans.cjs
- process.ts
- validate_wiki_pr_body.cjs
- session-context-file.ts
- operator-restart.ts
- push-credentials.ts
- codex-rollout.ts
- cms-handoff/ledger.ts
- recorded-gh-command.ts
- scan
- session-scope.ts
- marker-correction.ts
- remove-candidate.ts
- source-review-boundary.ts
- route-activation.ts
- projectOutbox
- goal-reviews.ts
- trial-pr-edit.ts
- telemetry/report.ts
- excerpts.ts
- GitHubDelivery
- trackingIssueMatcher
- Execute
- work-results.ts
- record-quota-writer-settings.ts
- publisher-wait.ts
- office-lessons.ts
- reconcile-merges.cjs
- source-comparison-packet.ts
- release-marker-policy.ts
- lesson-selection.ts
- shipped-paths.ts
- seeded-office-lessons.ts
- server/cli.ts
- continueAccessOnlyPlan
- run-usage.ts
- ProjectProgress
- detail-html.cjs
- DeploymentFence
- readiness/failed-check-diagnosis.ts
- security.ts
- delivery-scratch.ts
- pnpm-age-violation.ts
- evidence-text.ts
- retired-links.cjs
- it-specialist.ts
- covered-alert/observe.ts
- redact-evidence.ts
- validate_pr_body.cjs
- extract-worker.mjs
- restoreInPlace
- extract-worker.mjs
- command-registry.ts
- SessionBridge
- session-snapshot-cleanup.ts
- scheduled
- wait-idle.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 812 edges
2. `TicketJob` - 499 edges
3. `digest()` - 446 edges
4. `GitHubDelivery` - 273 edges
5. `command()` - 219 edges
6. `holdReason()` - 214 edges
7. `currentAssignment()` - 208 edges
8. `workKey()` - 176 edges
9. `OfficeSnapshot` - 167 edges
10. `StageResult` - 165 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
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
- 2-file cycle: `server/delivery/recovery/marker/recheck.ts -> server/scheduling/requests.ts -> server/delivery/recovery/marker/recheck.ts`
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (225 total, 8 thin omitted)

### Community 0 - "project-graphql.ts"
Cohesion: 0.08
Nodes (78): resumeBasePreflightBoard(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+70 more)

### Community 1 - "digest"
Cohesion: 0.04
Nodes (153): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, runHarnessStage(), metadataParkRecheck(), Park (+145 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.05
Nodes (61): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity() (+53 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (145): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+137 more)

### Community 4 - "publish-pr.ts"
Cohesion: 0.11
Nodes (36): AttestedCloseoutWait, harnessCloseout(), verifyMergeActions(), verifiedSuccessorForCloseout(), retryRead(), harnessStageResult(), receipt(), BoardRecoveryConflict (+28 more)

### Community 5 - "Conversation.tsx"
Cohesion: 0.11
Nodes (33): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, receiptLabel(), recheckLabels, slackMessageStatus(), SlackDeliveryCard() (+25 more)

### Community 6 - "ref_zod"
Cohesion: 0.08
Nodes (29): Fetch, NpmPublication, statementSchema, commit, comparison, sha, BrainStatusSchema, identity (+21 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (113): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+105 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (98): matchingAdoptionDelivery(), writerOutbox(), LANES, coveredAdoption(), officeDiagnostics(), compareDeliveryJobs(), DeliveryProgress, deliveryRoles (+90 more)

### Community 9 - "github-delivery.ts"
Cohesion: 0.03
Nodes (180): deliveryHumanHeld(), majorBranch(), botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs() (+172 more)

### Community 10 - "github-context.ts"
Cohesion: 0.05
Nodes (121): reviewedImplementer(), scratchInstructions(), assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE (+113 more)

### Community 11 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (48): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, currentGitHubProject(), currentGitHubSource() (+40 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.09
Nodes (42): failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+34 more)

### Community 13 - "index.ts"
Cohesion: 0.05
Nodes (57): alertScanHealth(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+49 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (86): effectIdGuard(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, decisionMarker() (+78 more)

### Community 15 - "redactEvidence"
Cohesion: 0.08
Nodes (56): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+48 more)

### Community 16 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (59): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+51 more)

### Community 17 - "restart-writer.ts"
Cohesion: 0.09
Nodes (46): quotaEffects(), readQuotaEffects(), expiredRefusal(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts() (+38 more)

### Community 18 - "OfficeProject"
Cohesion: 0.04
Nodes (62): IntakeView, ResumeProject, archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), correlatedBuild() (+54 more)

### Community 19 - "credential-spans.ts"
Cohesion: 0.05
Nodes (67): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+59 more)

### Community 20 - "App.tsx"
Cohesion: 0.04
Nodes (71): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+63 more)

### Community 21 - "vendor-readback-action.ts"
Cohesion: 0.11
Nodes (30): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, repeatedVendorReviewBlock(), stoppedInVendorReview() (+22 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (52): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+44 more)

### Community 23 - "index.tsx"
Cohesion: 0.05
Nodes (109): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+101 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.09
Nodes (62): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition() (+54 more)

### Community 25 - "deploy.ts"
Cohesion: 0.07
Nodes (61): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+53 more)

### Community 26 - "retrospective-facts.ts"
Cohesion: 0.05
Nodes (61): knowledgeActivity(), knowledgeActivityPage(), committedNotePage(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits() (+53 more)

### Community 27 - "display-check.ts"
Cohesion: 0.06
Nodes (64): displayDescendant(), inHistoryOf(), args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256 (+56 more)

### Community 28 - ".save"
Cohesion: 0.09
Nodes (47): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+39 more)

### Community 29 - "readBoundedBytesNoFollowSync"
Cohesion: 0.07
Nodes (62): INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner(), restoreInventory() (+54 more)

### Community 30 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (60): candidateWorkspaceEnvironment(), dispatchExposure(), prepareExposure(), CODEX_DEFAULTS, CODEX_EFFORTS, ModelRoute, qaPolicyRoute(), resolveModelRoute() (+52 more)

### Community 31 - "EffectIntent"
Cohesion: 0.07
Nodes (43): Write, FeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody() (+35 more)

### Community 32 - "PeoplePanel.tsx"
Cohesion: 0.12
Nodes (36): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+28 more)

### Community 33 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (64): canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+56 more)

### Community 34 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (68): cleanupDue(), retryCandidateCleanup(), BACKLOG_PROMOTION, promotionEffects(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED (+60 more)

### Community 35 - "currentAssignment"
Cohesion: 0.03
Nodes (216): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightReads(), readBoundResult() (+208 more)

### Community 36 - "lesson-issue-ready.ts"
Cohesion: 0.35
Nodes (9): firstLane(), instruction(), LaneMove, move(), readyLessonIssue(), readyPendingLessonIssues(), settle(), tryReadyLessonIssue() (+1 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (70): project, [projectId, jobId, ...extra], assessmentSubject(), privateInventory(), projectData(), backupDependencies(), record(), RecoveryDependency (+62 more)

### Community 38 - "knowledge.ts"
Cohesion: 0.04
Nodes (88): read(), assignmentKnowledge(), clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey (+80 more)

### Community 39 - "ref_node_crypto"
Cohesion: 0.23
Nodes (13): packedConsumerPnpmRepair(), sha256(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic() (+5 more)

### Community 40 - "records.ts"
Cohesion: 0.13
Nodes (35): changeTeam(), id, patch, revision, text, contradictedAssignments(), experiencePreview(), reconcileExperience() (+27 more)

### Community 41 - "intent.ts"
Cohesion: 0.08
Nodes (43): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+35 more)

### Community 42 - "prewriter.ts"
Cohesion: 0.19
Nodes (18): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), originalClaimEvidence(), originalClaimIds() (+10 more)

### Community 43 - "rate-limit-samples.ts"
Cohesion: 0.11
Nodes (16): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, WriteCredential, credentialOptions(), currentWriteCredential(), scope (+8 more)

### Community 44 - "incidents.ts"
Cohesion: 0.08
Nodes (57): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), digest(), incidentId() (+49 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (51): automaticPickupStatus(), createFeature(), featureEffectGate(), bindFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+43 more)

### Community 46 - "Offices"
Cohesion: 0.15
Nodes (5): QuestionNotifications, hasUnsavedOfficeMirror(), deliveryTeamQueue(), Offices, presentDeliveryJob()

### Community 47 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (25): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+17 more)

### Community 48 - "cx"
Cohesion: 0.04
Nodes (99): outboxSummary(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point (+91 more)

### Community 49 - "checkedProjectKey"
Cohesion: 0.06
Nodes (83): proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, assessLessonGap(), assessment, sentence (+75 more)

### Community 50 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (102): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), timeout, metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, deliveryStopKind() (+94 more)

### Community 51 - "private-recovery.ts"
Cohesion: 0.17
Nodes (26): discoveryPrompt(), planPrompt(), automaticIntakeWait(), planningContext(), draftAccessWait(), draftCaptureRetryOption(), draftScopeWait(), failedDraftCapture() (+18 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.08
Nodes (58): capabilityBlockedReviews(), latestReviews(), readinessFollowupVisible(), boundedEvidence(), expectedWait(), StopFacts, fingerprint(), FailedMailCheck (+50 more)

### Community 54 - "maintenance/source-recheck.ts"
Cohesion: 0.36
Nodes (6): origin, receipt, recheckProof(), sourceRechecked(), sourceStop(), SourceRecheck

### Community 55 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (45): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons() (+37 more)

### Community 56 - "Store"
Cohesion: 0.02
Nodes (307): assessmentDomain, assessOriginal(), privatePath(), hash, payload, row, originalWriter(), readOriginalWriter() (+299 more)

### Community 57 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (56): qualify(), maintenancePolicies(), previouslyAssigned(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding (+48 more)

### Community 58 - "on-merge-sync.cjs"
Cohesion: 0.12
Nodes (36): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+28 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 60 - "investigations/ledger.ts"
Cohesion: 0.10
Nodes (34): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+26 more)

### Community 61 - "pre-push-boundary.ts"
Cohesion: 0.21
Nodes (12): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+4 more)

### Community 62 - "bot-redo/reconcile.ts"
Cohesion: 0.06
Nodes (88): failedLookup(), stopInstruction(), Stopped, stoppedDeliveryTitle(), maintenanceCandidate(), accountedWrite(), publishedHead(), sha() (+80 more)

### Community 63 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (67): original(), BaselineClaim, readRetainedSource(), IssueEvidence, issueLines(), issueSource(), matchesScannerObservation(), readBinding() (+59 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.04
Nodes (98): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), approachFingerprint() (+90 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.07
Nodes (52): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+44 more)

### Community 66 - "github-workflows.ts"
Cohesion: 0.16
Nodes (20): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+12 more)

### Community 67 - "TicketJob"
Cohesion: 0.03
Nodes (157): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), recoverCompletedQuota(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+149 more)

### Community 68 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 69 - "writer-admission.ts"
Cohesion: 0.15
Nodes (30): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+22 more)

### Community 70 - "scheduler.ts"
Cohesion: 0.08
Nodes (19): Clock, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+11 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (71): retryingDelivery(), description(), pendingDeliveryChange(), ATTEMPT_DELAYS_MS, basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), decidedFor() (+63 more)

### Community 72 - "authorization.ts"
Cohesion: 0.11
Nodes (43): employeeTargetChanged, hasSource(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief(), gitRead(), verifiedReferences() (+35 more)

### Community 73 - "dependency-bots/adopt.ts"
Cohesion: 0.06
Nodes (89): currentOutbox(), material(), reservationOutbox(), inheritedOverrides, inspectionEnv, inspectionOverrides(), failedTargetRun(), failing (+81 more)

### Community 74 - "run.ts"
Cohesion: 0.12
Nodes (27): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+19 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (44): absent(), IncidentLedger, isOpen(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress() (+36 more)

### Community 76 - "assignment-prompt.ts"
Cohesion: 0.11
Nodes (23): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+15 more)

### Community 77 - "original-git.ts"
Cohesion: 0.16
Nodes (29): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), Git, hasCommit() (+21 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (43): readOnlyHistory(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership() (+35 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.12
Nodes (26): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+18 more)

### Community 80 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 81 - "scan.ts"
Cohesion: 0.11
Nodes (46): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, hash() (+38 more)

### Community 82 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (60): coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue() (+52 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.09
Nodes (42): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+34 more)

### Community 84 - "command"
Cohesion: 0.04
Nodes (70): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), address, github (+62 more)

### Community 85 - "readRepo"
Cohesion: 0.12
Nodes (26): coveredIssueReadback(), closure(), comment(), closeAlertIssue(), Attempt, beginAlertScan(), History, observations (+18 more)

### Community 86 - "store/effects.ts"
Cohesion: 0.07
Nodes (49): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+41 more)

### Community 87 - "admit-improvement.ts"
Cohesion: 0.17
Nodes (24): checkEmployeeTarget(), initiativePolicy, permitted(), assertCandidateScope(), assertEmployeeBase(), checkEmployeeDraft(), deliveryBlock(), mergedCloseout() (+16 more)

### Community 88 - "brain/brain-maintenance.ts"
Cohesion: 0.13
Nodes (19): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+11 more)

### Community 89 - "stage-result-schema.ts"
Cohesion: 0.06
Nodes (45): ApproachSchema, declaredReviewInputSchema, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested (+37 more)

### Community 90 - "goal-reporting.ts"
Cohesion: 0.13
Nodes (28): leadershipContext(), knowledgeEntries(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+20 more)

### Community 91 - "backlog-promotion.ts"
Cohesion: 0.11
Nodes (39): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold, CheckoutSource, currentCheckoutOwner() (+31 more)

### Community 92 - "qa-command.ts"
Cohesion: 0.12
Nodes (21): ancestry, deferred, nodeCases(), observedCases(), pass, plan, position, success (+13 more)

### Community 93 - "read-only-stop.ts"
Cohesion: 0.08
Nodes (38): nextAttemptAt(), classifyStop(), finishedSubjectResolution(), jiraQueueProgress(), consecutiveReadOnlyStops(), readOnlyFailure(), readOnlyStop(), readOnlyStopReason() (+30 more)

### Community 94 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (21): CaptureRecipient, cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+13 more)

### Community 95 - ".transaction"
Cohesion: 0.10
Nodes (39): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), DELAYS, MAX_EXECUTIONS (+31 more)

### Community 96 - "unsent-time.ts"
Cohesion: 0.18
Nodes (20): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Board, boardHours(), coverageSeconds(), fullReceipt() (+12 more)

### Community 97 - "projects.ts"
Cohesion: 0.06
Nodes (61): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+53 more)

### Community 98 - ".getEffect"
Cohesion: 0.07
Nodes (68): readBackLegacyLane(), CurrentOwner, commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment() (+60 more)

### Community 99 - ".emit"
Cohesion: 0.07
Nodes (42): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), requeueWaitedImplement(), enqueueMarkerReview(), enqueuePublisher() (+34 more)

### Community 100 - "coordination.ts"
Cohesion: 0.05
Nodes (45): reconcileNoticeConfirmations(), savePickup(), admitQueuedReview(), dependencyCompletionKey(), dependencyEligibility(), observePrerequisites(), PrerequisiteSchema, PrerequisitesSchema (+37 more)

### Community 101 - "notifications.ts"
Cohesion: 0.08
Nodes (31): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+23 more)

### Community 102 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.19
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 104 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (78): deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext, IntakeRequest (+70 more)

### Community 105 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (42): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+34 more)

### Community 106 - "writerSuccessor"
Cohesion: 0.15
Nodes (15): GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint(), Handoff (+7 more)

### Community 107 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (46): withWriteCredential(), harperRequests(), dailyCheckpointRoute(), Project, file, project, root, projectById() (+38 more)

### Community 108 - "private-draft.ts"
Cohesion: 0.20
Nodes (21): artifactPath(), digest(), document(), featureRoot(), compareBaseline(), prepareBaseline(), scopePaths(), SourceChanged (+13 more)

### Community 109 - "trial-packet.ts"
Cohesion: 0.10
Nodes (24): QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision, AppTrialPacket, BoundTrial (+16 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "sign-in-unpark.ts"
Cohesion: 0.11
Nodes (27): plainWords(), tidy(), MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), OUTCOME, qaComment(), remote() (+19 more)

### Community 112 - "classify-marked-commits.ts"
Cohesion: 0.13
Nodes (24): assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack(), relative() (+16 more)

### Community 113 - "quota-writer-attribution.ts"
Cohesion: 0.17
Nodes (16): codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+8 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.08
Nodes (60): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+52 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.09
Nodes (29): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), changedPaths(), { execFileSync }, files (+21 more)

### Community 116 - "service-health.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+14 more)

### Community 117 - "original-evidence.ts"
Cohesion: 0.21
Nodes (13): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+5 more)

### Community 118 - "action-facts.ts"
Cohesion: 0.16
Nodes (20): planningRejection(), rejectedDecision(), ActionFact, ActionStores, currentContract(), Finding, finding(), readback (+12 more)

### Community 119 - "telemetry.ts"
Cohesion: 0.12
Nodes (20): CacheWriteDuration, CODEX_ROWS, ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates, basisOf() (+12 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "scheduled-features.ts"
Cohesion: 0.30
Nodes (17): compatible(), issueKey(), validatePrerequisites(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight() (+9 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.08
Nodes (25): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest() (+17 more)

### Community 123 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 124 - "transport.ts"
Cohesion: 0.07
Nodes (42): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+34 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "run-accounting.ts"
Cohesion: 0.14
Nodes (23): BoundedRead, readBoundedNoFollow(), CompletionReader, HELPER_STDOUT_MAX_BYTES, helperAccounting(), codexPriceRef(), claudeAccounting(), codexAccounting() (+15 more)

### Community 127 - "conversations/conversations.ts"
Cohesion: 0.05
Nodes (64): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+56 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "agents.ts"
Cohesion: 0.03
Nodes (102): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), DISCUSSION_OWNERSHIP, READABLE_REPLY (+94 more)

### Community 131 - "app-config.ts"
Cohesion: 0.29
Nodes (15): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+7 more)

### Community 132 - "ITDeskBlockers.tsx"
Cohesion: 0.15
Nodes (20): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason() (+12 more)

### Community 133 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 134 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 135 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 136 - "retry-publication.ts"
Cohesion: 0.17
Nodes (11): shaPattern, Attempt, commit, date, files, id, pull, ref (+3 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, LiveSession, ContextThread (+11 more)

### Community 138 - "dependabot-tracker-timeline.ts"
Cohesion: 0.23
Nodes (11): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+3 more)

### Community 139 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 140 - "link-draft-issue.ts"
Cohesion: 0.25
Nodes (12): CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), assertDraftClaimHistory(), DRAFT_COMMENT_REFUSAL, draftCommentOmitted(), omissionBinding() (+4 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.11
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 142 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 143 - "hours-history.ts"
Cohesion: 0.11
Nodes (32): Attempt, correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers() (+24 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (25): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+17 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "work.ts"
Cohesion: 0.09
Nodes (27): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+19 more)

### Community 147 - "observe-metadata-patch.ts"
Cohesion: 0.12
Nodes (29): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), botEditor(), comparePatchHistory() (+21 more)

### Community 148 - "features.ts"
Cohesion: 0.08
Nodes (40): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+32 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 151 - "board-preflight.ts"
Cohesion: 0.08
Nodes (70): hasOrdinaryLaneWrite(), automationEffectsRefusal(), UnresolvedAutomationWrites, restoreBlockedDecision(), BlockReadPhase, assertBoardContinuation(), blockedBoardEpisodeId(), blockedBoardHistory() (+62 more)

### Community 152 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (36): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+28 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 154 - "shared.ts"
Cohesion: 0.03
Nodes (117): PendingIntent, Row, isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), draftStoppedByInvestigation() (+109 more)

### Community 155 - "ref_node_sqlite"
Cohesion: 0.22
Nodes (7): applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 156 - "poll-timings.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "github.ts"
Cohesion: 0.04
Nodes (91): disqualifiedPlacements, initialBacklogStatus(), boardReadFailure(), withGitHubOperation(), checkProvenance(), carry(), GitHubMonitor, boardStatusIdentity() (+83 more)

### Community 158 - "routing.cjs"
Cohesion: 0.15
Nodes (23): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+15 more)

### Community 159 - "workflow-audit/audit.ts"
Cohesion: 0.09
Nodes (42): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+34 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, slash(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+21 more)

### Community 161 - "plans.cjs"
Cohesion: 0.18
Nodes (20): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+12 more)

### Community 162 - "process.ts"
Cohesion: 0.09
Nodes (35): observeBinaryWrite(), childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline(), exitFailure(), inactivityWatch(), At (+27 more)

### Community 163 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 164 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+5 more)

### Community 165 - "operator-restart.ts"
Cohesion: 0.38
Nodes (9): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), remoteRefs() (+1 more)

### Community 166 - "push-credentials.ts"
Cohesion: 0.35
Nodes (9): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+1 more)

### Community 167 - "codex-rollout.ts"
Cohesion: 0.29
Nodes (9): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+1 more)

### Community 168 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (36): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+28 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "scan"
Cohesion: 0.33
Nodes (10): alternatingIndex(), cursor(), walk(), delivery(), isRow(), maintenance(), prInventory(), recent() (+2 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 172 - "marker-correction.ts"
Cohesion: 0.07
Nodes (72): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+64 more)

### Community 173 - "remove-candidate.ts"
Cohesion: 0.20
Nodes (20): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+12 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.22
Nodes (16): priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget(), LaunchContext (+8 more)

### Community 175 - "route-activation.ts"
Cohesion: 0.08
Nodes (50): ActiveEntry, GitHubAppConfig, RouteEntry, prEditProofRefusal(), admitBound(), githubIdentity(), discoveryAuthors(), appHistory() (+42 more)

### Community 176 - "projectOutbox"
Cohesion: 0.14
Nodes (40): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), projectOutbox(), item(), sameOwnerSteps(), existingItHandoff() (+32 more)

### Community 177 - "goal-reviews.ts"
Cohesion: 0.14
Nodes (21): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, jobAccepted() (+13 more)

### Community 178 - "trial-pr-edit.ts"
Cohesion: 0.10
Nodes (51): bindEditPacket(), editPatchTarget(), editPreState(), assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork() (+43 more)

### Community 179 - "telemetry/report.ts"
Cohesion: 0.21
Nodes (16): TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 180 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 181 - "GitHubDelivery"
Cohesion: 0.03
Nodes (90): CheckoutMismatch, Execute, installDependencies(), major(), removeAdoptedClone(), file, run, runs (+82 more)

### Community 182 - "trackingIssueMatcher"
Cohesion: 0.31
Nodes (8): issueTarget(), ownTracking(), trackingIssueAuthor(), trackingIssueMatcher(), trackingMarker(), centralCompanionHandoff(), centralCompanionIssue(), REPOSITORIES

### Community 183 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 184 - "work-results.ts"
Cohesion: 0.10
Nodes (24): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+16 more)

### Community 185 - "record-quota-writer-settings.ts"
Cohesion: 0.31
Nodes (6): comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), recordQuotaWriterSettings(), RunAccounting

### Community 186 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 187 - "office-lessons.ts"
Cohesion: 0.06
Nodes (76): positiveProviderId(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+68 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 189 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (49): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+41 more)

### Community 192 - "shipped-paths.ts"
Cohesion: 0.39
Nodes (7): blob(), exportSnapshot(), MODES, treeEntries(), TreeEntry, verifySnapshot(), walk()

### Community 193 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 195 - "continueAccessOnlyPlan"
Cohesion: 0.48
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 196 - "run-usage.ts"
Cohesion: 0.33
Nodes (5): CodexRollout, claudeUsage(), codexUsage(), count(), RunUsage

### Community 198 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 199 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 200 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (31): actionsRunId(), CheckJobAgreement, positive(), STATE, UNFINISHED, commitStatusFailed(), completedCheckFailed(), safeName() (+23 more)

### Community 201 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 202 - "delivery-scratch.ts"
Cohesion: 0.23
Nodes (14): cleanOne(), cleanupDeliveryScratch(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry (+6 more)

### Community 203 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 204 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "it-specialist.ts"
Cohesion: 0.12
Nodes (24): OwnerStepItem, ownerStepItems(), signIn(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor() (+16 more)

### Community 207 - "covered-alert/observe.ts"
Cohesion: 0.07
Nodes (67): coveredAuthority(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+59 more)

### Community 208 - "redact-evidence.ts"
Cohesion: 0.15
Nodes (16): JsonLayers, AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED (+8 more)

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

### Community 219 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 220 - "SessionBridge"
Cohesion: 0.18
Nodes (7): InventoryScan, SessionBridge, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 224 - "scheduled"
Cohesion: 0.70
Nodes (5): earlier(), runKey(), scheduled(), lineage(), root()

### Community 225 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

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

- **Why does `Store` connect `Store` to `project-graphql.ts`, `digest`, `publish-pr.ts`, `ref_zod`, `run-retrospective.ts`, `resume-arrivals.ts`, `github-delivery.ts`, `github-context.ts`, `index.ts`, `metadata-recheck-cards.ts`, `redactEvidence`, `blocker-followups.ts`, `restart-writer.ts`, `OfficeProject`, `vendor-readback-action.ts`, `incidents/routes.ts`, `ref_node_fs`, `deploy.ts`, `retrospective-facts.ts`, `display-check.ts`, `.save`, `worker-runtime.ts`, `EffectIntent`, `resume-arrivals.ts`, `assignment-poll.ts`, `currentAssignment`, `lesson-issue-ready.ts`, `ref_node_sqlite`, `knowledge.ts`, `ref_node_crypto`, `records.ts`, `intent.ts`, `prewriter.ts`, `scheduled-captures.ts`, `Offices`, `identity-runtime.ts`, `checkedProjectKey`, `OfficeSnapshot`, `private-recovery.ts`, `weekly-rollup.ts`, `accessibility-sources.ts`, `cms-handoff/capture.ts`, `investigations/ledger.ts`, `bot-redo/reconcile.ts`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `github-workflows.ts`, `TicketJob`, `time-scope.ts`, `writer-admission.ts`, `scheduler.ts`, `delivery-retry.ts`, `authorization.ts`, `dependency-bots/adopt.ts`, `run.ts`, `judge-resumes.ts`, `assignment-prompt.ts`, `original-git.ts`, `scheduled-work.ts`, `write-boundary.ts`, `tracking-issue.ts`, `promotion-pr.ts`, `command`, `readRepo`, `store/effects.ts`, `admit-improvement.ts`, `brain/brain-maintenance.ts`, `goal-reporting.ts`, `backlog-promotion.ts`, `read-only-stop.ts`, `.transaction`, `unsent-time.ts`, `.getEffect`, `.emit`, `coordination.ts`, `notifications.ts`, `state-parts.ts`, `linked-pickup.ts`, `writerSuccessor`, `failed-native-archive.ts`, `private-draft.ts`, `sign-in-unpark.ts`, `classify-marked-commits.ts`, `original-evidence.ts`, `action-facts.ts`, `scheduled-features.ts`, `daily-cto.ts`, `transport.ts`, `observe-github-merges.ts`, `run-accounting.ts`, `conversations/conversations.ts`, `agents.ts`, `ITDeskBlockers.tsx`, `dependabot-tracker-timeline.ts`, `link-draft-issue.ts`, `session-bridge.ts`, `hours-history.ts`, `cost-ledger.ts`, `observe-metadata-patch.ts`, `features.ts`, `board-preflight.ts`, `pre-tool-vendor-readback.ts`, `shared.ts`, `ref_node_sqlite`, `poll-timings.ts`, `github.ts`, `push-credentials.ts`, `cms-handoff/ledger.ts`, `marker-correction.ts`, `remove-candidate.ts`, `source-review-boundary.ts`, `route-activation.ts`, `projectOutbox`, `goal-reviews.ts`, `trial-pr-edit.ts`, `GitHubDelivery`, `Execute`, `record-quota-writer-settings.ts`, `office-lessons.ts`, `source-comparison-packet.ts`, `lesson-selection.ts`, `shipped-paths.ts`, `ProjectProgress`, `readiness/failed-check-diagnosis.ts`, `delivery-scratch.ts`, `it-specialist.ts`, `covered-alert/observe.ts`, `redact-evidence.ts`, `SessionBridge`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07857142857142857 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `publish-pr.ts`, `github-delivery.ts`, `github-context.ts`, `metadata-recheck-cards.ts`, `restart-writer.ts`, `observe-metadata-patch.ts`, `vendor-readback-action.ts`, `board-preflight.ts`, `pre-tool-vendor-readback.ts`, `shared.ts`, `worker-runtime.ts`, `workflow-audit/audit.ts`, `assignment-poll.ts`, `currentAssignment`, `operator-restart.ts`, `ref_node_sqlite`, `knowledge.ts`, `cms-handoff/ledger.ts`, `intent.ts`, `prewriter.ts`, `marker-correction.ts`, `projectOutbox`, `OfficeSnapshot`, `trial-pr-edit.ts`, `GitHubDelivery`, `maintenance/source-recheck.ts`, `Store`, `record-quota-writer-settings.ts`, `office-lessons.ts`, `release-marker-policy.ts`, `source-review-evidence.ts`, `TicketJob`, `authorization.ts`, `scheduled-work.ts`, `covered-alert/observe.ts`, `it-specialist.ts`, `tracking-issue.ts`, `admit-improvement.ts`, `.emit`, `failed-native-archive.ts`, `trial-packet.ts`, `quota-writer-attribution.ts`, `original-evidence.ts`, `conversations/conversations.ts`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.03832351858667648 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `project-graphql.ts`, `digest`, `agents.ts`, `officeTime`, `publish-pr.ts`, `ref_zod`, `run-retrospective.ts`, `resume-arrivals.ts`, `github-delivery.ts`, `github-context.ts`, `recovery-read-scope.ts`, `link-draft-issue.ts`, `call-scope.ts`, `metadata-recheck-cards.ts`, `restart-writer.ts`, `board-preflight.ts`, `shared.ts`, `worker-runtime.ts`, `resume-arrivals.ts`, `assignment-poll.ts`, `currentAssignment`, `operator-restart.ts`, `prewriter.ts`, `marker-correction.ts`, `remove-candidate.ts`, `scheduled-captures.ts`, `OfficeSnapshot`, `GitHubDelivery`, `stopped-record.ts`, `Store`, `bot-redo/reconcile.ts`, `ProjectProgress`, `writer-admission.ts`, `delivery-retry.ts`, `scheduler.ts`, `dependency-bots/adopt.ts`, `delivery-scratch.ts`, `readiness/failed-check-diagnosis.ts`, `authorization.ts`, `original-git.ts`, `it-specialist.ts`, `covered-alert/observe.ts`, `scheduled-work.ts`, `scan.ts`, `tracking-issue.ts`, `readRepo`, `admit-improvement.ts`, `goal-reporting.ts`, `backlog-promotion.ts`, `.getEffect`, `coordination.ts`, `linked-pickup.ts`, `sign-in-unpark.ts`, `original-evidence.ts`, `action-facts.ts`, `transport.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.054212454212454214 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.048663543675943784 - nodes in this community are weakly interconnected._