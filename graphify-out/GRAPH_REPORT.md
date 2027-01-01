# Graph Report - the-office  (2027-01-01)

## Corpus Check
- 2107 files · ~975,346 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11656 nodes · 56385 edges · 220 communities (210 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1577 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `45c630ef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dependency-bots/adopt.ts
- TicketJob
- conversations/conversations.ts
- officeTime
- worker-runtime.ts
- github/issue-publication.ts
- copy.ts
- record-trigger.ts
- resume-arrivals.ts
- weekly-rollup.ts
- delivery-task.ts
- readOwnedSessionArtifact
- call-scope.ts
- index.ts
- activeEffectId
- run-retrospective.ts
- promotion-pr.ts
- OfficeSnapshot
- Store
- credential-spans.ts
- App.tsx
- enrollment-gate.ts
- incidents/routes.ts
- index.tsx
- .save
- ref_node_fs
- ticket-evidence.ts
- github-check-selection.ts
- .save
- readBoundedBytesNoFollowSync
- incidents.ts
- config.ts
- queue-repairs.ts
- ref_node_crypto
- Role
- delivery-authority.ts
- setup-stop-cap.ts
- ref_node_sqlite
- recovery-read-scope.ts
- projects.ts
- marker-correction.ts
- investigations/ledger.ts
- routing.ts
- .emit
- stopped-record.ts
- scheduled-captures.ts
- original-git.ts
- readArtifact
- cx
- admit-improvement.ts
- Ticket
- MapView.tsx
- credential-spans.ts
- supplemental-assignment.ts
- request-contract.ts
- continue-ownership-read.ts
- fresh-instructions.ts
- agents.ts
- refresh-issue-state.cjs
- cms-handoff/capture.ts
- classify-marked-commits.ts
- delivery-repairs.ts
- bot-redo/reconcile.ts
- readiness/failed-check-diagnosis.ts
- ticket-stage-runner.ts
- display-check.ts
- route-activation.ts
- brain/brain-maintenance.ts
- accessibility-sources.ts
- coordination-pump.ts
- .getEffect
- delivery-retry.ts
- sanitize
- observe-reservations.ts
- observe-prs.ts
- server/conversations/recheck.ts
- preferences-store.ts
- .transaction
- scheduled-work.ts
- trial-pr-edit.ts
- current-outbox.ts
- backlog-promotion.ts
- it-specialist.ts
- controller-runtime.ts
- maintenance/maintenance.ts
- ServiceHealthPanel.tsx
- features.ts
- architecture/audit.ts
- telemetry.ts
- read-only-stop.ts
- store/effects.ts
- GitHubDelivery
- shared.ts
- ref_node_child_process
- pnpm-age-violation.ts
- write-boundary.ts
- features/commands.ts
- ref_node_path
- service-health.ts
- admit-repair-waits.ts
- automation-merge.ts
- scheduler.ts
- rate-limit-samples.ts
- state-parts.ts
- handsOff
- failed-native-files.ts
- resolve-recipient.ts
- tracking-issue.ts
- resume-after-sign-in.ts
- owned-artifact.ts
- history-budget.ts
- pr-observation-shape.ts
- alert-issue.ts
- recorded-gh-command.ts
- deploy-command.ts
- ref_zod
- goal-reviews.ts
- github-workflows.ts
- on-merge-sync.cjs
- failed-native-archive.ts
- merge-wiki-sync.cjs
- assignment-prompt.ts
- detail-html.cjs
- timed-statements.ts
- redact-evidence.ts
- observe-github-merges.ts
- assignment-poll.ts
- security.ts
- board-preflight.ts
- audit-plan-candidates.cjs
- lifecycle/contract.ts
- quota-writer-attribution.ts
- control-store.ts
- restoreInPlace
- call-ledger.ts
- TelemetryPanel.tsx
- release-marker-policy.ts
- session-context-client.ts
- module-facts.ts
- wiki-check.ts
- store.ts
- session-bridge.ts
- cms-handoff/ledger.ts
- interrupted-work-recovery.ts
- cost-ledger.ts
- archive-plan.cjs
- judge-resumes.ts
- digest
- QuestionStepper.tsx
- session-context-file.ts
- jira-attempts.ts
- blocker-followups.ts
- follow-up-tools.ts
- harness-baseline.ts
- stage-result-schema.ts
- validation-recheck.ts
- poll-timings.ts
- pr-observation-graphql.ts
- routing.cjs
- compare-handoffs.ts
- telemetry/report.ts
- plans.cjs
- spawn-command.ts
- transport.ts
- session-context-file.ts
- continue-access-only-plan.ts
- DeploymentFence
- stop-reason.ts
- deploy.ts
- scoped-reads.ts
- publisher-wait.ts
- session-scope.ts
- MaintenanceRun
- source-comparison-packet.ts
- source-review-boundary.ts
- qa-diagnostics.ts
- it-request.ts
- OfficeProject
- windowFor
- marker-interruption.ts
- daily-cto.ts
- github-delivery.ts
- ci-checkpoint.ts
- record-push.ts
- scan.ts
- FeatureWorkflow
- reuse-quality.mjs
- knowledge.ts
- reconcile-merges.cjs
- workflow-audit/audit.ts
- codex-rollout.ts
- install-service.mjs
- metadata-park-words.ts
- validate_wiki_pr_body.cjs
- plan-competition.ts
- wait-idle.ts
- CheckoutMismatch
- packed-consumer-pnpm.ts
- session-snapshot-cleanup.ts
- work.ts
- delivery-scratch.ts
- time-scope.ts
- retired-links.cjs
- HistoryRefusal
- RecoveryReadEvidence
- quality-script-evidence.ts
- source-review-evidence.ts
- wiki-graph.cjs
- validate_pr_body.cjs
- extract-worker.mjs
- extract-worker.mjs
- qa-plan-retry.ts
- slack-supersession.ts
- common.cjs
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts
- unit-test-scope.mjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 822 edges
2. `TicketJob` - 515 edges
3. `digest()` - 475 edges
4. `GitHubDelivery` - 276 edges
5. `command()` - 215 edges
6. `holdReason()` - 214 edges
7. `currentAssignment()` - 214 edges
8. `workKey()` - 176 edges
9. `StageResult` - 169 edges
10. `OfficeSnapshot` - 168 edges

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
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/preparation-checks.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/readiness/preparation-checks.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/stage-reconciliation.ts -> server/delivery/readiness/preparation-checks.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/office/project-bindings.ts -> server/office/projects.ts -> server/office/ticket-key.ts -> server/office/project-bindings.ts`
- 3-file cycle: `server/workers/exit-failure.ts -> server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/exit-failure.ts`

## Communities (220 total, 10 thin omitted)

### Community 0 - "dependency-bots/adopt.ts"
Cohesion: 0.10
Nodes (50): closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane(), openDependabotPulls(), readRepo() (+42 more)

### Community 1 - "TicketJob"
Cohesion: 0.03
Nodes (177): retryRead(), runHarnessStage(), harnessStageResult(), receipt(), publicationClosingQuery, publishedClosingIssues(), metadataParkRecheck(), Park (+169 more)

### Community 2 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (55): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+47 more)

### Community 3 - "officeTime"
Cohesion: 0.04
Nodes (156): OfficeProposal, RetrospectiveRecord, WeeklyRollup, clockOptions, day, Instant, milliseconds, minutes (+148 more)

### Community 4 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (86): candidateWorkspaceEnvironment(), guidanceExcerpt(), digest(), dispatchExposure(), prepareExposure(), checkedProjectKey(), lessonForProject(), INSTALLED (+78 more)

### Community 5 - "github/issue-publication.ts"
Cohesion: 0.05
Nodes (50): JiraFeaturePublisher, FeaturePublisher, PublicationReceipt, hasIssueBody(), Assign, Board, Content, GitHubIssuePublisher (+42 more)

### Community 6 - "copy.ts"
Cohesion: 0.13
Nodes (23): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+15 more)

### Community 7 - "record-trigger.ts"
Cohesion: 0.07
Nodes (92): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), recordLearningOpportunity(), baselined() (+84 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.04
Nodes (142): metadataParkAction(), ADOPTION_STALLED_MS, backlogPromotionActionFields(), deliveryStopKind(), firstGitHubMailbox(), projectOutbox(), item(), readinessFollowupVisible() (+134 more)

### Community 9 - "weekly-rollup.ts"
Cohesion: 0.08
Nodes (43): assessLessonGap(), assessment, sentence, checkExistingWork(), coverageHead(), read(), verifyCitation(), deliveryMetrics() (+35 more)

### Community 10 - "delivery-task.ts"
Cohesion: 0.23
Nodes (11): scratchInstructions(), APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), compactSteps(), suppliedReviewHistory() (+3 more)

### Community 11 - "readOwnedSessionArtifact"
Cohesion: 0.05
Nodes (46): read(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems (+38 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.08
Nodes (47): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+39 more)

### Community 13 - "index.ts"
Cohesion: 0.05
Nodes (61): alertScanHealth(), resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+53 more)

### Community 14 - "activeEffectId"
Cohesion: 0.03
Nodes (207): description(), PendingIntent, Row, resumeBasePreflightBoard(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), initialBacklog() (+199 more)

### Community 15 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (72): brainMaintenance(), PUBLICATION_EVIDENCE, BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap() (+64 more)

### Community 16 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 17 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (90): githubProgressAction(), timeout, openActions(), OwnerStepItem, ownerStepItems(), signIn(), label(), newerThan() (+82 more)

### Community 18 - "Store"
Cohesion: 0.05
Nodes (93): unreplayableQuotaWriter(), latestWriterRun(), writerRestartPending(), basePreflightLaneId(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+85 more)

### Community 19 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 20 - "App.tsx"
Cohesion: 0.04
Nodes (82): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf() (+74 more)

### Community 21 - "enrollment-gate.ts"
Cohesion: 0.20
Nodes (22): featureById(), assertEnrollable(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), publishFeature() (+14 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (62): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+54 more)

### Community 23 - "index.tsx"
Cohesion: 0.05
Nodes (102): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+94 more)

### Community 24 - ".save"
Cohesion: 0.08
Nodes (61): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition() (+53 more)

### Community 25 - "ref_node_fs"
Cohesion: 0.09
Nodes (46): [cmd,...rawArgs], runningRevision(), runningRevision(), AppTrialCommandIO, runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+38 more)

### Community 26 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (30): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+22 more)

### Community 27 - "github-check-selection.ts"
Cohesion: 0.13
Nodes (33): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+25 more)

### Community 28 - ".save"
Cohesion: 0.09
Nodes (47): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+39 more)

### Community 29 - "readBoundedBytesNoFollowSync"
Cohesion: 0.07
Nodes (62): acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner(), writeDurableIfAbsent(), restoreInventory() (+54 more)

### Community 30 - "incidents.ts"
Cohesion: 0.09
Nodes (44): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), details(), frozenKey() (+36 more)

### Community 31 - "config.ts"
Cohesion: 0.10
Nodes (46): discoveryPrompt(), planPrompt(), DiscoverySchema, FeatureCommandSchema, FreshDiscoverySchema, FreshPlanSchema, FreshQuestionSchema, HarnessCommand (+38 more)

### Community 32 - "queue-repairs.ts"
Cohesion: 0.21
Nodes (20): reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry(), transientScannerJobs(), queueSourceRepair() (+12 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.11
Nodes (65): admissible(), canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+57 more)

### Community 34 - "Role"
Cohesion: 0.11
Nodes (39): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+31 more)

### Community 35 - "delivery-authority.ts"
Cohesion: 0.05
Nodes (110): inspect(), assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, requireDeliveryAuthority() (+102 more)

### Community 36 - "setup-stop-cap.ts"
Cohesion: 0.08
Nodes (36): parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), rerunsInterruptedQA(), officeRefusedQA(), QA_STAGES (+28 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (67): assessmentSubject(), privateInventory(), systemClock, backupDependencies(), record(), RecoveryDependency, backupObserver(), identity() (+59 more)

### Community 38 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 39 - "projects.ts"
Cohesion: 0.05
Nodes (75): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+67 more)

### Community 40 - "marker-correction.ts"
Cohesion: 0.08
Nodes (62): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+54 more)

### Community 41 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (66): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+58 more)

### Community 42 - "routing.ts"
Cohesion: 0.10
Nodes (29): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription(), Subscription (+21 more)

### Community 43 - ".emit"
Cohesion: 0.05
Nodes (75): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+67 more)

### Community 44 - "stopped-record.ts"
Cohesion: 0.06
Nodes (78): capabilityBlockedReviews(), latestReviews(), WriterEvidence, ActionStores, currentContract(), Finding, finding(), readback (+70 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (51): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+43 more)

### Community 46 - "original-git.ts"
Cohesion: 0.14
Nodes (36): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+28 more)

### Community 47 - "readArtifact"
Cohesion: 0.07
Nodes (49): actionInputs(), ActionInputs, extract(), changedAction(), pins(), artifactInstructions, artifactTransport, ancestry (+41 more)

### Community 48 - "cx"
Cohesion: 0.08
Nodes (63): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+55 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.08
Nodes (58): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+50 more)

### Community 50 - "Ticket"
Cohesion: 0.09
Nodes (34): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+26 more)

### Community 51 - "MapView.tsx"
Cohesion: 0.03
Nodes (103): TeamView, KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown (+95 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "supplemental-assignment.ts"
Cohesion: 0.17
Nodes (41): assessMajor(), baselineReturn(), installerReturn(), previousQA(), requirePreviousTermination(), claimSupplemental(), DependencyReads, exhaustedQA (+33 more)

### Community 54 - "request-contract.ts"
Cohesion: 0.19
Nodes (14): savedStageCompletion(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats() (+6 more)

### Community 55 - "continue-ownership-read.ts"
Cohesion: 0.17
Nodes (19): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+11 more)

### Community 56 - "fresh-instructions.ts"
Cohesion: 0.30
Nodes (9): Execute, readInstructionsAt(), readSuppliedInstructions(), suppliedInstructionsBlock(), suppliedInstructionsCodexArguments(), suppliedInstructionsReference(), prepareMajorSource(), CIInstructions (+1 more)

### Community 57 - "agents.ts"
Cohesion: 0.04
Nodes (89): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+81 more)

### Community 58 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (58): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+50 more)

### Community 60 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (32): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+24 more)

### Community 61 - "delivery-repairs.ts"
Cohesion: 0.16
Nodes (22): removeAdoptedClone(), namedRepairIds(), adoptedReviewCandidate(), ciCheckout(), finishCISetup(), verifyCIHooks(), prepareCIMetadataRepair(), approachFingerprint() (+14 more)

### Community 62 - "bot-redo/reconcile.ts"
Cohesion: 0.08
Nodes (64): REBASE, rebaseArgs(), rebaseComment(), belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects() (+56 more)

### Community 63 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.17
Nodes (21): observeFailedMergeChecks(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+13 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (64): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+56 more)

### Community 65 - "display-check.ts"
Cohesion: 0.05
Nodes (84): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+76 more)

### Community 66 - "route-activation.ts"
Cohesion: 0.07
Nodes (61): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+53 more)

### Community 67 - "brain/brain-maintenance.ts"
Cohesion: 0.08
Nodes (30): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+22 more)

### Community 68 - "accessibility-sources.ts"
Cohesion: 0.10
Nodes (38): actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding(), handoffIssue() (+30 more)

### Community 69 - "coordination-pump.ts"
Cohesion: 0.09
Nodes (50): reconcileNoticeConfirmations(), MergeNotifications, implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+42 more)

### Community 70 - ".getEffect"
Cohesion: 0.10
Nodes (25): errorDetail(), observeMetadataPatch(), diagnosticProof(), ownedArtifact(), rawHash(), recoverDiscovery(), scopeNote(), GitHubOperations (+17 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (54): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+46 more)

### Community 72 - "sanitize"
Cohesion: 0.07
Nodes (87): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+79 more)

### Community 73 - "observe-reservations.ts"
Cohesion: 0.07
Nodes (77): currentOutbox(), material(), reservationOutbox(), deliveryRetryDecisions(), failedTargetRun(), failing, passing, PushEvidence (+69 more)

### Community 74 - "observe-prs.ts"
Cohesion: 0.06
Nodes (66): resumeProviderReviews(), mergedByOwner(), observe(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged() (+58 more)

### Community 75 - "server/conversations/recheck.ts"
Cohesion: 0.08
Nodes (37): finishLegacyItReadback(), admitRecheck(), dispatchRecheck(), queueAnsweredRecheck(), resumablePilots(), slackSubject(), target(), Topic (+29 more)

### Community 76 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 77 - ".transaction"
Cohesion: 0.10
Nodes (23): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), reserveReplacement(), stageBudget(), recoverFeatures() (+15 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (46): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), deliverySlot(), closeoutRequestResolved() (+38 more)

### Community 79 - "trial-pr-edit.ts"
Cohesion: 0.06
Nodes (93): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+85 more)

### Community 80 - "current-outbox.ts"
Cohesion: 0.10
Nodes (35): BacklogPromotionAction, WriterReads, vendorReadbackConversationHistory(), BACKLOG_PROMOTION, checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt() (+27 more)

### Community 81 - "backlog-promotion.ts"
Cohesion: 0.13
Nodes (34): refreshBacklogPromotionOutbox(), assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold, currentCheckoutOwner(), recordCheckoutHold(), checkCompetingCheckout() (+26 more)

### Community 82 - "it-specialist.ts"
Cohesion: 0.13
Nodes (22): replacedReadback(), providerFailure(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+14 more)

### Community 83 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (20): project, [projectId, jobId, ...extra], file, project, root, projectData(), StoreDatabase, controllerEffects() (+12 more)

### Community 84 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (36): qualify(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+28 more)

### Community 85 - "ServiceHealthPanel.tsx"
Cohesion: 0.13
Nodes (26): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics() (+18 more)

### Community 86 - "features.ts"
Cohesion: 0.07
Nodes (53): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+45 more)

### Community 87 - "architecture/audit.ts"
Cohesion: 0.16
Nodes (22): Audit, audit(), browser(), inventory(), sizeLimit, check(), additions(), compare() (+14 more)

### Community 88 - "telemetry.ts"
Cohesion: 0.10
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+19 more)

### Community 89 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (34): nextAttemptAt(), jiraQueueProgress(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run (+26 more)

### Community 90 - "store/effects.ts"
Cohesion: 0.15
Nodes (19): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification() (+11 more)

### Community 91 - "GitHubDelivery"
Cohesion: 0.03
Nodes (107): pendingQuotaWriter(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout() (+99 more)

### Community 92 - "shared.ts"
Cohesion: 0.05
Nodes (90): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+82 more)

### Community 93 - "ref_node_child_process"
Cohesion: 0.12
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 94 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 95 - "write-boundary.ts"
Cohesion: 0.04
Nodes (68): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+60 more)

### Community 96 - "features/commands.ts"
Cohesion: 0.22
Nodes (26): commandFeature(), reviewQuestions(), draftAccessWait(), draftCaptureRetryOption(), failedDraftCapture(), DRAFT_CAPTURE_WAIT, isCaptureRound(), recoverSavedDraftCapture() (+18 more)

### Community 97 - "ref_node_path"
Cohesion: 0.05
Nodes (63): [id, job, ...extra], project, address, github, issue, jira, parse(), providerEmail() (+55 more)

### Community 98 - "service-health.ts"
Cohesion: 0.09
Nodes (30): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+22 more)

### Community 99 - "admit-repair-waits.ts"
Cohesion: 0.12
Nodes (23): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), COVERING (+15 more)

### Community 100 - "automation-merge.ts"
Cohesion: 0.17
Nodes (33): majorBranch(), approveMerge(), assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), guardBoardMerge(), observeAutomationMerge(), automationMergePolicy() (+25 more)

### Community 101 - "scheduler.ts"
Cohesion: 0.11
Nodes (17): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+9 more)

### Community 102 - "rate-limit-samples.ts"
Cohesion: 0.12
Nodes (13): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, QuotaGovernor, iso(), of(), RateLimitSamples (+5 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.08
Nodes (31): AdmissionComparison, AdmissionSnapshot, snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder(), comparableRow(), START_EVENT_KINDS (+23 more)

### Community 104 - "handsOff"
Cohesion: 0.08
Nodes (74): deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+66 more)

### Community 105 - "failed-native-files.ts"
Cohesion: 0.09
Nodes (21): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+13 more)

### Community 106 - "resolve-recipient.ts"
Cohesion: 0.16
Nodes (15): DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search, searchIds() (+7 more)

### Community 107 - "tracking-issue.ts"
Cohesion: 0.09
Nodes (36): ensureTrackingIssue(), issueTarget(), knownDependabotTracker(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+28 more)

### Community 108 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 109 - "owned-artifact.ts"
Cohesion: 0.11
Nodes (30): BoundedBytes, BoundedRead, byteIdentity(), done(), readBoundedNoFollow(), reasonOf(), comparable(), EvidenceOutcome (+22 more)

### Community 110 - "history-budget.ts"
Cohesion: 0.11
Nodes (18): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+10 more)

### Community 111 - "pr-observation-shape.ts"
Cohesion: 0.18
Nodes (20): withGitHubOperation(), githubPRDescription(), failPRInventory(), PRInventoryError, closingDirectives(), enumValue(), graphqlPR(), mapped() (+12 more)

### Community 112 - "alert-issue.ts"
Cohesion: 0.11
Nodes (34): readBackOrThrow(), alertClosureNotice(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue() (+26 more)

### Community 113 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.09
Nodes (43): pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), DeployCommandOptions, report() (+35 more)

### Community 115 - "ref_zod"
Cohesion: 0.08
Nodes (29): Fetch, NpmPublication, statementSchema, BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema (+21 more)

### Community 116 - "goal-reviews.ts"
Cohesion: 0.14
Nodes (20): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, jobAccepted() (+12 more)

### Community 117 - "github-workflows.ts"
Cohesion: 0.16
Nodes (20): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+12 more)

### Community 118 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 119 - "failed-native-archive.ts"
Cohesion: 0.10
Nodes (33): ActionFact, harperReviewed(), maintenanceAction(), harperRequests(), coveredMaintenanceStop(), nativeReadbackOwner(), projectById(), checkFailedNative() (+25 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.10
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "assignment-prompt.ts"
Cohesion: 0.16
Nodes (16): concernsInvestigation(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), contextPacket() (+8 more)

### Community 122 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 123 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 124 - "redact-evidence.ts"
Cohesion: 0.08
Nodes (23): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), JudgeResumesInput, ResumeArrivalsInput, absent() (+15 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (89): cleanupDeliveryScratch(), cleanupDue(), retryCandidateCleanup(), promotionEffects(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED (+81 more)

### Community 127 - "security.ts"
Cohesion: 0.07
Nodes (49): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, attemptKnowledge(), az(), AzureMonitor, buildUrl() (+41 more)

### Community 128 - "board-preflight.ts"
Cohesion: 0.06
Nodes (95): bindingChanged(), hasOrdinaryLaneWrite(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, intent(), receipt(), assertBoardAdmissionBinding() (+87 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "lifecycle/contract.ts"
Cohesion: 0.25
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+3 more)

### Community 131 - "quota-writer-attribution.ts"
Cohesion: 0.23
Nodes (14): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+6 more)

### Community 132 - "control-store.ts"
Cohesion: 0.19
Nodes (8): DATA, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 133 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 134 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 135 - "TelemetryPanel.tsx"
Cohesion: 0.10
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

### Community 139 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 140 - "store.ts"
Cohesion: 0.04
Nodes (98): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+90 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.11
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 142 - "cms-handoff/ledger.ts"
Cohesion: 0.07
Nodes (44): cmsHandoffCommand(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant (+36 more)

### Community 143 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (27): NOT_LANDED_SETTLE_MS, settleNotLanded(), likePrefix(), costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress() (+19 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (48): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+40 more)

### Community 147 - "digest"
Cohesion: 0.03
Nodes (280): resumeReviewedMerge(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+272 more)

### Community 148 - "QuestionStepper.tsx"
Cohesion: 0.12
Nodes (28): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, FeatureRoundAuthor, OutboxQuestionRound(), send() (+20 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "jira-attempts.ts"
Cohesion: 0.20
Nodes (12): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, LiveAnchor (+4 more)

### Community 151 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (54): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), APPROVED_REFUSAL (+46 more)

### Community 152 - "follow-up-tools.ts"
Cohesion: 0.09
Nodes (35): cardSchema, commentSchema, followUpReceipt(), FollowUpReceipt, followUpWrite(), FollowUpWrite, id, providerId (+27 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 154 - "stage-result-schema.ts"
Cohesion: 0.05
Nodes (58): ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS (+50 more)

### Community 155 - "validation-recheck.ts"
Cohesion: 0.12
Nodes (35): baseRefusal(), Candidate, CandidateMismatch, candidateProof(), requireMatch(), legacyMismatch, oid(), read() (+27 more)

### Community 156 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.11
Nodes (31): ChildRequest, headCheckRuns(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), isOid() (+23 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 160 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.10
Nodes (26): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+18 more)

### Community 163 - "transport.ts"
Cohesion: 0.08
Nodes (39): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+31 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.18
Nodes (17): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+9 more)

### Community 165 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 167 - "stop-reason.ts"
Cohesion: 0.23
Nodes (9): SourceClosed, Counts, planningCheck, planningHold, automationEffectsRefusal(), UnresolvedAutomationWrites, ReviewWait, settledRequest() (+1 more)

### Community 168 - "deploy.ts"
Cohesion: 0.08
Nodes (67): Body, DeploymentFenceState, fenceTokenDigest(), absentAdmission(), compareAdmissions(), ControllerEffects, DEPLOY_PROJECT, abandon() (+59 more)

### Community 169 - "scoped-reads.ts"
Cohesion: 0.26
Nodes (9): CLOSING_LINK_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+1 more)

### Community 170 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.18
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), recordLink(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation (+9 more)

### Community 172 - "MaintenanceRun"
Cohesion: 0.09
Nodes (50): ProducedIssue, captureFollowUpFailure(), missingFollowUpReport(), originalFollowUp(), check(), requireEvidence(), stoppedFollowUpWithoutReport(), readFollowUpObject() (+42 more)

### Community 173 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.19
Nodes (18): sourceGap, priorComparisons(), savedSourceEvidence(), accessibilitySources(), assertSourceReviewCommand(), contains(), identity, inventory (+10 more)

### Community 175 - "qa-diagnostics.ts"
Cohesion: 0.20
Nodes (17): HarnessControl, Check, qaCommand(), completePrefix(), diagnosticOutput(), passingCaseLines(), qaTestReceipt(), qaTranscript() (+9 more)

### Community 176 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 177 - "OfficeProject"
Cohesion: 0.05
Nodes (40): rememberProviderRecoverySuccess(), DirectoryConnection, disqualifiedPlacements, initialBacklogStatus(), IntakeView, GitHubMonitor, boardStatusIdentity(), Field (+32 more)

### Community 178 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 179 - "marker-interruption.ts"
Cohesion: 0.38
Nodes (9): attachCheckout(), interruptCorrectionAtStartup(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), blockOnReleaseMarker(), releaseMarkerStop() (+1 more)

### Community 180 - "daily-cto.ts"
Cohesion: 0.06
Nodes (29): connectInitiative(), hasUnsavedOfficeMirror(), DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt() (+21 more)

### Community 181 - "github-delivery.ts"
Cohesion: 0.03
Nodes (234): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), readBoundResult(), recoverCompletedQuota(), reviewedImplementer(), closeoutReceipt(), findingsBlock() (+226 more)

### Community 182 - "ci-checkpoint.ts"
Cohesion: 0.58
Nodes (8): assignmentIdentity(), inputs(), observed(), Owner, pathFor(), prepareCICheckpoint(), receipt(), verifyCICheckpoint()

### Community 183 - "record-push.ts"
Cohesion: 0.19
Nodes (14): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+6 more)

### Community 184 - "scan.ts"
Cohesion: 0.06
Nodes (81): Source, safeOrigin(), Checks, ChecksForHead, labels, Observation, observations(), terminal (+73 more)

### Community 186 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 187 - "knowledge.ts"
Cohesion: 0.04
Nodes (114): DeclaredReviewInput, WriterHandoff, writerHandoffSchema, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson() (+106 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "workflow-audit/audit.ts"
Cohesion: 0.07
Nodes (57): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+49 more)

### Community 190 - "codex-rollout.ts"
Cohesion: 0.33
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 191 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 192 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 193 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 194 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 195 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 198 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "work.ts"
Cohesion: 0.10
Nodes (25): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+17 more)

### Community 202 - "delivery-scratch.ts"
Cohesion: 0.27
Nodes (13): cleanOne(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry, detachedPath() (+5 more)

### Community 204 - "time-scope.ts"
Cohesion: 0.13
Nodes (29): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+21 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 207 - "HistoryRefusal"
Cohesion: 0.08
Nodes (52): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+44 more)

### Community 210 - "quality-script-evidence.ts"
Cohesion: 0.09
Nodes (24): shaPattern, assertQualitySourceBound(), Binding, entry, inventory, qualityBytes(), qualityScriptEvidence(), Read (+16 more)

### Community 211 - "source-review-evidence.ts"
Cohesion: 0.05
Nodes (83): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), IssueEvidence, issueLines() (+75 more)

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

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 228 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 243 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `dependency-bots/adopt.ts`, `TicketJob`, `conversations/conversations.ts`, `worker-runtime.ts`, `github/issue-publication.ts`, `copy.ts`, `record-trigger.ts`, `resume-arrivals.ts`, `weekly-rollup.ts`, `delivery-task.ts`, `readOwnedSessionArtifact`, `index.ts`, `activeEffectId`, `run-retrospective.ts`, `promotion-pr.ts`, `OfficeSnapshot`, `enrollment-gate.ts`, `incidents/routes.ts`, `.save`, `ticket-evidence.ts`, `.save`, `config.ts`, `queue-repairs.ts`, `ref_node_crypto`, `delivery-authority.ts`, `setup-stop-cap.ts`, `ref_node_sqlite`, `marker-correction.ts`, `investigations/ledger.ts`, `routing.ts`, `.emit`, `stopped-record.ts`, `scheduled-captures.ts`, `original-git.ts`, `readArtifact`, `cx`, `admit-improvement.ts`, `Ticket`, `supplemental-assignment.ts`, `request-contract.ts`, `continue-ownership-read.ts`, `fresh-instructions.ts`, `agents.ts`, `cms-handoff/capture.ts`, `classify-marked-commits.ts`, `delivery-repairs.ts`, `bot-redo/reconcile.ts`, `readiness/failed-check-diagnosis.ts`, `ticket-stage-runner.ts`, `display-check.ts`, `route-activation.ts`, `brain/brain-maintenance.ts`, `accessibility-sources.ts`, `coordination-pump.ts`, `.getEffect`, `delivery-retry.ts`, `sanitize`, `observe-reservations.ts`, `observe-prs.ts`, `server/conversations/recheck.ts`, `.transaction`, `scheduled-work.ts`, `trial-pr-edit.ts`, `current-outbox.ts`, `backlog-promotion.ts`, `it-specialist.ts`, `controller-runtime.ts`, `maintenance/maintenance.ts`, `ServiceHealthPanel.tsx`, `features.ts`, `read-only-stop.ts`, `store/effects.ts`, `GitHubDelivery`, `shared.ts`, `write-boundary.ts`, `features/commands.ts`, `ref_node_path`, `admit-repair-waits.ts`, `scheduler.ts`, `state-parts.ts`, `handsOff`, `tracking-issue.ts`, `resume-after-sign-in.ts`, `owned-artifact.ts`, `history-budget.ts`, `alert-issue.ts`, `ref_zod`, `goal-reviews.ts`, `github-workflows.ts`, `failed-native-archive.ts`, `assignment-prompt.ts`, `redact-evidence.ts`, `observe-github-merges.ts`, `assignment-poll.ts`, `security.ts`, `board-preflight.ts`, `control-store.ts`, `store.ts`, `session-bridge.ts`, `cms-handoff/ledger.ts`, `interrupted-work-recovery.ts`, `cost-ledger.ts`, `judge-resumes.ts`, `digest`, `jira-attempts.ts`, `blocker-followups.ts`, `validation-recheck.ts`, `poll-timings.ts`, `pr-observation-graphql.ts`, `transport.ts`, `continue-access-only-plan.ts`, `stop-reason.ts`, `deploy.ts`, `scoped-reads.ts`, `MaintenanceRun`, `source-comparison-packet.ts`, `source-review-boundary.ts`, `qa-diagnostics.ts`, `it-request.ts`, `OfficeProject`, `marker-interruption.ts`, `daily-cto.ts`, `github-delivery.ts`, `ci-checkpoint.ts`, `record-push.ts`, `FeatureWorkflow`, `knowledge.ts`, `workflow-audit/audit.ts`, `delivery-scratch.ts`, `time-scope.ts`, `HistoryRefusal`, `source-review-evidence.ts`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `dependency-bots/adopt.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10273224043715846 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `dependency-bots/adopt.ts`, `TicketJob`, `conversations/conversations.ts`, `board-preflight.ts`, `quota-writer-attribution.ts`, `worker-runtime.ts`, `copy.ts`, `resume-arrivals.ts`, `release-marker-policy.ts`, `wiki-check.ts`, `store.ts`, `activeEffectId`, `cms-handoff/ledger.ts`, `OfficeSnapshot`, `Store`, `follow-up-tools.ts`, `github-check-selection.ts`, `validation-recheck.ts`, `queue-repairs.ts`, `ref_node_crypto`, `delivery-authority.ts`, `ref_node_sqlite`, `marker-correction.ts`, `investigations/ledger.ts`, `.emit`, `MaintenanceRun`, `github-delivery.ts`, `supplemental-assignment.ts`, `record-push.ts`, `continue-ownership-read.ts`, `ci-checkpoint.ts`, `knowledge.ts`, `workflow-audit/audit.ts`, `readiness/failed-check-diagnosis.ts`, `brain/brain-maintenance.ts`, `.getEffect`, `sanitize`, `observe-prs.ts`, `server/conversations/recheck.ts`, `scheduled-work.ts`, `trial-pr-edit.ts`, `current-outbox.ts`, `source-review-evidence.ts`, `maintenance/maintenance.ts`, `GitHubDelivery`, `shared.ts`, `ref_node_path`, `automation-merge.ts`, `failed-native-files.ts`, `tracking-issue.ts`, `owned-artifact.ts`, `failed-native-archive.ts`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.03304012014589144 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `dependency-bots/adopt.ts`, `board-preflight.ts`, `conversations/conversations.ts`, `officeTime`, `worker-runtime.ts`, `record-trigger.ts`, `resume-arrivals.ts`, `delivery-task.ts`, `readOwnedSessionArtifact`, `store.ts`, `call-scope.ts`, `activeEffectId`, `interrupted-work-recovery.ts`, `run-retrospective.ts`, `OfficeSnapshot`, `Store`, `digest`, `enrollment-gate.ts`, `index.tsx`, `github-check-selection.ts`, `validation-recheck.ts`, `queue-repairs.ts`, `ref_node_crypto`, `delivery-authority.ts`, `transport.ts`, `recovery-read-scope.ts`, `stop-reason.ts`, `marker-correction.ts`, `routing.ts`, `stopped-record.ts`, `original-git.ts`, `readArtifact`, `qa-diagnostics.ts`, `marker-interruption.ts`, `github-delivery.ts`, `supplemental-assignment.ts`, `record-push.ts`, `fresh-instructions.ts`, `scan.ts`, `knowledge.ts`, `delivery-repairs.ts`, `bot-redo/reconcile.ts`, `readiness/failed-check-diagnosis.ts`, `ticket-stage-runner.ts`, `workflow-audit/audit.ts`, `plan-competition.ts`, `coordination-pump.ts`, `delivery-retry.ts`, `sanitize`, `observe-reservations.ts`, `delivery-scratch.ts`, `observe-prs.ts`, `scheduled-work.ts`, `HistoryRefusal`, `trial-pr-edit.ts`, `backlog-promotion.ts`, `it-specialist.ts`, `GitHubDelivery`, `shared.ts`, `ref_node_path`, `automation-merge.ts`, `scheduler.ts`, `handsOff`, `tracking-issue.ts`, `alert-issue.ts`, `ref_zod`, `observe-github-merges.ts`, `assignment-poll.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `conversations/conversations.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05741626794258373 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.042460962514161864 - nodes in this community are weakly interconnected._