# Graph Report - the-office  (2027-01-01)

## Corpus Check
- 2100 files · ~975,212 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11650 nodes · 56366 edges · 219 communities (210 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1578 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ac18a8e8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .emit
- deliveryInputSha256
- AssignmentKnowledge.tsx
- officeTime
- weekly-rollup.ts
- write-boundary.ts
- intent.ts
- run-retrospective.ts
- resume-arrivals.ts
- accept-stage-result.ts
- StageResult
- recovery-read-scope.ts
- metered-runner.ts
- index.ts
- assertDeliveryMayMutate
- vendor-readback-action.ts
- promotion-pr.ts
- Outbox.tsx
- activeEffectId
- credential-spans.ts
- App.tsx
- enrollment-gate.ts
- incidents/routes.ts
- index.tsx
- .getEffect
- service-plist.ts
- ticket-evidence.ts
- github.ts
- .save
- ref_node_fs
- incidents.ts
- EffectIntent
- effect.ts
- resume-arrivals.ts
- Role
- digest
- github-calls.ts
- ref_node_sqlite
- retrieval.ts
- projects.ts
- marker-correction.ts
- investigations/ledger.ts
- assignment-prompt.ts
- qa-process.ts
- redactEvidence
- scheduled-captures.ts
- original-git.ts
- supplemental-assignment.ts
- cx
- admit-improvement.ts
- ref_node_path
- constellation-runtime.ts
- credential-spans.ts
- stopped-record.ts
- agents.ts
- Engine
- delivery-task.ts
- Ticket
- refresh-issue-state.cjs
- cms-handoff/capture.ts
- indeterminate
- record-push.ts
- github-readiness.ts
- owner-merged-stopped.ts
- ticket-stage-runner.ts
- command
- route-activation.ts
- Execute
- readArtifact
- coordination.ts
- scheduler.ts
- delivery-retry.ts
- authorization.ts
- observe-reservations.ts
- closeout.ts
- conversations/conversations.ts
- provider-evidence.ts
- shared.ts
- scheduled-work.ts
- trial-comment.ts
- .transaction
- run.ts
- it-specialist.ts
- trial-pr-edit.ts
- brain/brain-maintenance.ts
- project-graphql.ts
- process.ts
- architecture/audit.ts
- owned-artifact.ts
- read-only-stop.ts
- pr-metadata.ts
- GitHubDelivery
- control-store.ts
- publish-refresh.cjs
- native-claim-refusals.ts
- identity-runtime.ts
- ref_node_crypto
- worker-runtime.ts
- service-health.ts
- follow-up-alerts.ts
- session-inventory-worker.ts
- ControlStore
- cms-handoff/ledger.ts
- state-parts.ts
- handsOff
- failed-native-archive.ts
- app-config.ts
- GitHubOperations
- assessment.ts
- wiki-check.ts
- snapshot-stores.ts
- currentAssignment
- covered-alert/observe.ts
- recorded-gh-command.ts
- deploy-command.ts
- ref_zod
- command-registry.ts
- checkout-ownership.ts
- on-merge-sync.cjs
- delivery-evidence.ts
- merge-wiki-sync.cjs
- scan.ts
- detail-html.cjs
- OfficeConfigView.tsx
- inventory-startup-wait.ts
- observe-github-merges.ts
- return-to-pickup.ts
- OfficeProject
- board-preflight.ts
- audit-plan-candidates.cjs
- continue-access-only-plan.ts
- ProjectProgress
- call-ledger.ts
- restoreInPlace
- wait-idle.ts
- cx
- release-marker-policy.ts
- session-context-client.ts
- module-facts.ts
- readBoundedBytesNoFollowSync
- http/commands.ts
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
- qa/assignment.ts
- validation-recheck.ts
- poll-timings.ts
- pr-observation-graphql.ts
- routing.cjs
- compare-handoffs.ts
- source-comparison-packet.ts
- plans.cjs
- CommandFailure
- workflow-log/capture.ts
- session-context-file.ts
- evidence-text.ts
- DeploymentFence
- retry-publication.ts
- deploy.ts
- CheckoutMismatch
- session-scope.ts
- MaintenanceRun
- remove-candidate.ts
- source-review-boundary.ts
- qa-diagnostics.ts
- it-request.ts
- open-issue-list.ts
- observeAutomaticReturn
- packed-consumer-pnpm.ts
- team-conversation-pump.ts
- Store
- Goals.tsx
- repair.ts
- github-delivery.ts
- sanitize
- knowledge.ts
- reconcile-merges.cjs
- workflow-audit/audit.ts
- proof-comment.ts
- reconcile-ci-diagnosis.ts
- validate_wiki_pr_body.cjs
- windowFor
- lessons-view.ts
- session-snapshot-cleanup.ts
- work.ts
- delivery-scratch.ts
- project-holds.ts
- time-scope.ts
- retired-links.cjs
- HistoryRefusal
- RecoveryReadEvidence
- verified-ci-retry.ts
- accessibility-sources.ts
- wiki-graph.cjs
- validate_pr_body.cjs
- extract-worker.mjs
- extract-worker.mjs
- create-candidate.ts
- qa-plan-retry.ts
- slack-supersession.ts
- common.cjs
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts
- handover-cms.ts
- ref_node_child_process
- reuse-quality.mjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 820 edges
2. `TicketJob` - 514 edges
3. `digest()` - 477 edges
4. `GitHubDelivery` - 275 edges
5. `command()` - 215 edges
6. `holdReason()` - 214 edges
7. `currentAssignment()` - 214 edges
8. `workKey()` - 176 edges
9. `StageResult` - 168 edges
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
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/preparation-checks.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 2-file cycle: `server/delivery/readiness/automation-merge.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/readiness/preparation-checks.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/stage-reconciliation.ts -> server/delivery/readiness/preparation-checks.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/readiness/major-upgrades/evidence.ts -> server/delivery/readiness/major-upgrades/supplemental-evidence.ts -> server/delivery/readiness/major-upgrades/review-correction.ts -> server/delivery/readiness/major-upgrades/evidence.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/conversations/notifications.ts -> server/leadership/send-goal-notice.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 3-file cycle: `server/conversations/notifications.ts -> server/maintenance/brain/send-maintenance-notice.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 3-file cycle: `server/delivery/board/base-preflight-status.ts -> server/delivery/board/read-status-effect.ts -> server/delivery/board/lane-effect.ts -> server/delivery/board/base-preflight-status.ts`

## Communities (219 total, 9 thin omitted)

### Community 0 - ".emit"
Cohesion: 0.03
Nodes (121): cleanupDeliveryScratch(), retryCandidateCleanup(), coveredSubjects(), AdmissionOwners, matchingOwner(), confirmedGone(), goneQuery(), STOPPED (+113 more)

### Community 1 - "deliveryInputSha256"
Cohesion: 0.04
Nodes (130): retryRead(), parkUnadmittedMetadata(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+122 more)

### Community 2 - "AssignmentKnowledge.tsx"
Cohesion: 0.13
Nodes (21): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText (+13 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (142): githubProgressAction(), timeout, firstGitHubMailbox(), label(), newerThan(), observed(), pendingBuildTimings(), providerProgressAction() (+134 more)

### Community 4 - "weekly-rollup.ts"
Cohesion: 0.06
Nodes (46): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLearningPackets(), packetReferences(), expireLessons(), expiring() (+38 more)

### Community 5 - "write-boundary.ts"
Cohesion: 0.10
Nodes (29): GitHubAppConfig, AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS (+21 more)

### Community 6 - "intent.ts"
Cohesion: 0.07
Nodes (48): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+40 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (99): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), suggestionInstruction(), recordLearningOpportunity() (+91 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.04
Nodes (139): capabilityBlockedReviews(), latestReviews(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, deliveryStopKind(), projectOutbox(), item() (+131 more)

### Community 9 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (88): currentBoundWorker(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), acceptStageResult() (+80 more)

### Community 10 - "StageResult"
Cohesion: 0.05
Nodes (113): reviewedImplementer(), DECISION_KINDS, needsDecision(), assertRecoveredImplementationApproach(), recordJobApproach(), stopReason(), byteDigest(), pathWithin() (+105 more)

### Community 11 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (39): CallCounts, currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+31 more)

### Community 12 - "metered-runner.ts"
Cohesion: 0.07
Nodes (53): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+45 more)

### Community 13 - "index.ts"
Cohesion: 0.05
Nodes (65): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+57 more)

### Community 14 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (89): assertDeliveryMayMutate(), admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+81 more)

### Community 15 - "vendor-readback-action.ts"
Cohesion: 0.07
Nodes (53): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+45 more)

### Community 16 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 17 - "Outbox.tsx"
Cohesion: 0.05
Nodes (64): openActions(), knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, DAYS (+56 more)

### Community 18 - "activeEffectId"
Cohesion: 0.10
Nodes (55): hasLaneEffect(), readBackLegacyLane(), Route, CurrentOwner, protectedAlertOriginal(), activeEffectId(), protectedPlanning(), restoreBlockedDecision() (+47 more)

### Community 19 - "credential-spans.ts"
Cohesion: 0.06
Nodes (66): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+58 more)

### Community 20 - "App.tsx"
Cohesion: 0.04
Nodes (77): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf() (+69 more)

### Community 21 - "enrollment-gate.ts"
Cohesion: 0.23
Nodes (19): currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+11 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (74): actionFacts(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+66 more)

### Community 23 - "index.tsx"
Cohesion: 0.04
Nodes (136): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, lessonDecisionState(), OutboxLessonDecision(), OutboxSavedImplementation() (+128 more)

### Community 24 - ".getEffect"
Cohesion: 0.06
Nodes (75): settleNotLanded(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document() (+67 more)

### Community 25 - "service-plist.ts"
Cohesion: 0.12
Nodes (29): ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare() (+21 more)

### Community 26 - "ticket-evidence.ts"
Cohesion: 0.06
Nodes (63): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+55 more)

### Community 27 - "github.ts"
Cohesion: 0.05
Nodes (61): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+53 more)

### Community 28 - ".save"
Cohesion: 0.07
Nodes (58): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+50 more)

### Community 29 - "ref_node_fs"
Cohesion: 0.07
Nodes (60): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists() (+52 more)

### Community 30 - "incidents.ts"
Cohesion: 0.06
Nodes (58): ActionFact, ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+50 more)

### Community 31 - "EffectIntent"
Cohesion: 0.05
Nodes (55): FeaturePublisher, PublicationReceipt, publishFeature(), Assign, Board, Content, GitHubIssuePublisher, hasIssueBody() (+47 more)

### Community 32 - "effect.ts"
Cohesion: 0.07
Nodes (57): HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard(), DependabotPR, ensureTrackingIssue(), findTrackingIssue(), issueTarget() (+49 more)

### Community 33 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (80): restartStoppedWriters(), unchangedSinceAccepted(), ordinaryWriterRestart(), releaseFunds(), stoppedWriter(), stoppedWriterRun(), writerRestartCandidate(), writerRecoveryView() (+72 more)

### Community 34 - "Role"
Cohesion: 0.08
Nodes (49): Experience, TeamView, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+41 more)

### Community 35 - "digest"
Cohesion: 0.03
Nodes (183): readBoundRecovery(), readBoundResult(), inspect(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaObserver(), quotaOriginal() (+175 more)

### Community 36 - "github-calls.ts"
Cohesion: 0.10
Nodes (14): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, WriteCredential, AuthenticationCounters (+6 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (66): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+58 more)

### Community 38 - "retrieval.ts"
Cohesion: 0.04
Nodes (68): knowledgeActivity(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products, relevantNote() (+60 more)

### Community 39 - "projects.ts"
Cohesion: 0.05
Nodes (74): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+66 more)

### Community 40 - "marker-correction.ts"
Cohesion: 0.07
Nodes (67): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+59 more)

### Community 41 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (36): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), APPROVED_REFUSAL, investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource() (+28 more)

### Community 42 - "assignment-prompt.ts"
Cohesion: 0.14
Nodes (22): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+14 more)

### Community 43 - "qa-process.ts"
Cohesion: 0.25
Nodes (12): HarnessControl, withHarnessWork(), Check, harnessChecks(), harnessValidate(), harnessValidationEligible(), scriptExit(), Outcome (+4 more)

### Community 44 - "redactEvidence"
Cohesion: 0.08
Nodes (51): deliveryRetryDecisions(), WriterEvidence, attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), credentialSpans(), ordered() (+43 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (53): createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+45 more)

### Community 46 - "original-git.ts"
Cohesion: 0.13
Nodes (39): Classification, ClassifyInput, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+31 more)

### Community 47 - "supplemental-assignment.ts"
Cohesion: 0.10
Nodes (63): assessMajor(), verifiedCases(), baselineReturn(), majorEvidence(), majorNext(), majorSeal(), gitLauncherCases(), gitLauncherReturn() (+55 more)

### Community 48 - "cx"
Cohesion: 0.07
Nodes (66): labels, displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+58 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (96): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+88 more)

### Community 50 - "ref_node_path"
Cohesion: 0.11
Nodes (35): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), Execute (+27 more)

### Community 51 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.11
Nodes (33): expectedWait(), StopFacts, LANES, failureOutranks(), foldMirroredTicketWorkers(), rollupRecord(), failed(), handedBack() (+25 more)

### Community 54 - "agents.ts"
Cohesion: 0.04
Nodes (76): ConversationResultSchema, followupReadOnly(), itChatPrompt(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema (+68 more)

### Community 55 - "Engine"
Cohesion: 0.03
Nodes (66): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+58 more)

### Community 56 - "delivery-task.ts"
Cohesion: 0.19
Nodes (14): scratchInstructions(), APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+6 more)

### Community 57 - "Ticket"
Cohesion: 0.04
Nodes (80): ctoChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, PICKUP_CHAT, PickupSchema (+72 more)

### Community 58 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (64): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+56 more)

### Community 60 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 61 - "record-push.ts"
Cohesion: 0.12
Nodes (25): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+17 more)

### Community 62 - "github-readiness.ts"
Cohesion: 0.05
Nodes (110): accountedWrite(), publishedHead(), sha(), majorBranch(), majorTurn(), approveMerge(), AdoptionBinding, assertAutomationAuthority() (+102 more)

### Community 63 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (90): namedRepairIds(), afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+82 more)

### Community 65 - "command"
Cohesion: 0.05
Nodes (91): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+83 more)

### Community 66 - "route-activation.ts"
Cohesion: 0.13
Nodes (32): ActiveEntry, RollbackEntry, RouteEntry, prEditProofRefusal(), appHistory(), bindingMatches(), configuredBinding(), held() (+24 more)

### Community 67 - "Execute"
Cohesion: 0.09
Nodes (56): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove() (+48 more)

### Community 68 - "readArtifact"
Cohesion: 0.14
Nodes (23): actionInputs(), ActionInputs, extract(), changedAction(), pins(), artifactInstructions, artifactTransport, gitReads (+15 more)

### Community 69 - "coordination.ts"
Cohesion: 0.05
Nodes (67): reconcileNoticeConfirmations(), notOwned(), coveredAuthority(), coveringOwner(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence() (+59 more)

### Community 70 - "scheduler.ts"
Cohesion: 0.13
Nodes (15): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+7 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (60): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+52 more)

### Community 72 - "authorization.ts"
Cohesion: 0.07
Nodes (85): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+77 more)

### Community 73 - "observe-reservations.ts"
Cohesion: 0.07
Nodes (73): material(), reservationOutbox(), failedTargetRun(), failing, passing, PushEvidence, PushResult, targetPush() (+65 more)

### Community 74 - "closeout.ts"
Cohesion: 0.18
Nodes (19): AttestedCloseoutWait, harnessCloseout(), runHarnessStage(), harnessStageResult(), receipt(), publicationClosingQuery, publishedClosingIssues(), BoardRecoveryConflict (+11 more)

### Community 75 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (42): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), currentOutbox() (+34 more)

### Community 76 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+14 more)

### Community 77 - "shared.ts"
Cohesion: 0.05
Nodes (60): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), PreferencesRouteContext, fields, PreferencesPatch (+52 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (53): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), vendorReadbackConversationHistory(), deliverySlot() (+45 more)

### Community 79 - "trial-comment.ts"
Cohesion: 0.11
Nodes (40): ProofComment, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitBound() (+32 more)

### Community 80 - ".transaction"
Cohesion: 0.14
Nodes (31): featureItemComplete(), reconcileFeatureCompletion(), document(), featureRoot(), manifestFromPlan(), helperTelemetry(), DELAYS, MAX_EXECUTIONS (+23 more)

### Community 81 - "run.ts"
Cohesion: 0.12
Nodes (28): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, effectEvidenceRef(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, workerEvidenceRef(), INVOCATION_SOURCE_REFS (+20 more)

### Community 82 - "it-specialist.ts"
Cohesion: 0.14
Nodes (22): replacedReadback(), providerFailure(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, recoveryHeld() (+14 more)

### Community 83 - "trial-pr-edit.ts"
Cohesion: 0.10
Nodes (40): matchesPatchTarget(), observeMetadataPatch(), bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket (+32 more)

### Community 84 - "brain/brain-maintenance.ts"
Cohesion: 0.13
Nodes (20): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+12 more)

### Community 85 - "project-graphql.ts"
Cohesion: 0.11
Nodes (48): recheckBasePreflight(), initialBacklog(), initialManualStart(), Lane, laneName(), MOVABLE, movableLane(), moveLane() (+40 more)

### Community 86 - "process.ts"
Cohesion: 0.07
Nodes (47): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+39 more)

### Community 87 - "architecture/audit.ts"
Cohesion: 0.16
Nodes (22): Audit, audit(), browser(), inventory(), sizeLimit, check(), additions(), compare() (+14 more)

### Community 88 - "owned-artifact.ts"
Cohesion: 0.05
Nodes (68): read(), NOTIFY_HELPER, notifyHelperResolution(), BoundedBytes, BoundedRead, done(), readBoundedNoFollow(), readOwnedSessionArtifact() (+60 more)

### Community 89 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (37): nextAttemptAt(), jiraQueueProgress(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure() (+29 more)

### Community 90 - "pr-metadata.ts"
Cohesion: 0.20
Nodes (18): botEditor(), comparePatchHistory(), errorDetail(), matchingField(), observedResponse(), ReadSource, refField(), editQualification() (+10 more)

### Community 91 - "GitHubDelivery"
Cohesion: 0.06
Nodes (51): exhaustBasePreflight(), enterBoundRetry(), parentPrerequisite(), recordCandidateCleanup(), maintenanceCandidate(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout() (+43 more)

### Community 92 - "control-store.ts"
Cohesion: 0.18
Nodes (9): DATA, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot() (+1 more)

### Community 93 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 94 - "native-claim-refusals.ts"
Cohesion: 0.23
Nodes (16): activeClaim, attempt(), attemptIds(), claimActions, claimReference, claimResponse, completedSeparately(), identifiesClaim() (+8 more)

### Community 95 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (23): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+15 more)

### Community 96 - "ref_node_crypto"
Cohesion: 0.12
Nodes (49): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), planningContext(), confirmBrief(), FeaturePlanningBindings (+41 more)

### Community 97 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (74): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), PRContent, quotaProposal(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft (+66 more)

### Community 98 - "service-health.ts"
Cohesion: 0.08
Nodes (27): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), PROJECT_BINDINGS (+19 more)

### Community 99 - "follow-up-alerts.ts"
Cohesion: 0.11
Nodes (26): maintenanceVerifiedDraft(), returnDraftToPromotion(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup() (+18 more)

### Community 100 - "session-inventory-worker.ts"
Cohesion: 0.20
Nodes (13): InventoryScan, scanSessions(), postedProjects(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report (+5 more)

### Community 101 - "ControlStore"
Cohesion: 0.12
Nodes (11): DailyCTO, EvidenceRequestConflict, dailyReviewPrompt(), reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports, WAITING (+3 more)

### Community 102 - "cms-handoff/ledger.ts"
Cohesion: 0.08
Nodes (41): cmsHandoffCommand(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant (+33 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 104 - "handsOff"
Cohesion: 0.05
Nodes (117): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), currentCheckoutOwner(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards() (+109 more)

### Community 105 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (42): project, [projectId, jobId, ...extra], withWriteCredential(), projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope() (+34 more)

### Community 106 - "app-config.ts"
Cohesion: 0.11
Nodes (27): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+19 more)

### Community 107 - "GitHubOperations"
Cohesion: 0.33
Nodes (4): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint()

### Community 108 - "assessment.ts"
Cohesion: 0.21
Nodes (13): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row, originalWriter() (+5 more)

### Community 109 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "currentAssignment"
Cohesion: 0.09
Nodes (39): NOT_AT_TARGET, readBackSavedDraftUpdates(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), assertDraftClaimHistory(), DRAFT_COMMENT_REFUSAL (+31 more)

### Community 112 - "covered-alert/observe.ts"
Cohesion: 0.14
Nodes (31): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), closure(), comment() (+23 more)

### Community 113 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.05
Nodes (77): projectData(), StoreDatabase, controllerEffects(), CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin() (+69 more)

### Community 115 - "ref_zod"
Cohesion: 0.06
Nodes (37): Fetch, NpmPublication, statementSchema, BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema (+29 more)

### Community 116 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 117 - "checkout-ownership.ts"
Cohesion: 0.32
Nodes (13): assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold, CheckoutSource, recordCheckoutHold(), checkCompetingCheckout(), CheckoutCandidate (+5 more)

### Community 118 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 119 - "delivery-evidence.ts"
Cohesion: 0.20
Nodes (21): followupAction(), activationContext(), bindDeliveryRequest(), currentQASelection(), deliveryEvidence(), directStage(), exactRequestVisit(), hasNativeVisit() (+13 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 122 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 123 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 124 - "inventory-startup-wait.ts"
Cohesion: 0.16
Nodes (10): pendingQuotaBaseRecovery(), clearHandoffOwner(), ALWAYS, HEADED, inventoryStartupWait(), readsInventory(), STARTUP_WAIT_REASON, stoppedBaseRefresh() (+2 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "return-to-pickup.ts"
Cohesion: 0.17
Nodes (19): commentAuthor(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+11 more)

### Community 127 - "OfficeProject"
Cohesion: 0.05
Nodes (67): IntakeView, githubPRDescription(), az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs() (+59 more)

### Community 128 - "board-preflight.ts"
Cohesion: 0.12
Nodes (46): hasOrdinaryLaneWrite(), laneEffectKey(), blockEffects(), BlockReadPhase, assertBoardContinuation(), blockedBoardHistory(), blockedOwnerRefusal(), proveBlockedBoard() (+38 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 132 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 133 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 134 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 135 - "cx"
Cohesion: 0.09
Nodes (44): args, build, buildDisplay, confirmed, TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable() (+36 more)

### Community 136 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.12
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+10 more)

### Community 138 - "module-facts.ts"
Cohesion: 0.27
Nodes (9): browser, contractGlobals(), Dependency, dependencyOf(), definitions(), moduleFacts(), visit(), literal() (+1 more)

### Community 139 - "readBoundedBytesNoFollowSync"
Cohesion: 0.22
Nodes (13): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, config(), ghLaunchProfile(), verify() (+5 more)

### Community 140 - "http/commands.ts"
Cohesion: 0.05
Nodes (58): recoverCTOInput(), CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known (+50 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 142 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (38): qualify(), maintenancePolicies(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+30 more)

### Community 143 - "offices.ts"
Cohesion: 0.11
Nodes (12): resumablePilots(), reconcileConversation(), QuestionNotifications, connectInitiative(), hasUnsavedOfficeMirror(), seedOfficeLessons(), DELIVERY_CONCURRENCY, LOCAL_BINDINGS (+4 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (26): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+18 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (55): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, boundaryCrossed(), Crossing (+47 more)

### Community 147 - "holdReason"
Cohesion: 0.03
Nodes (203): rememberProviderRecoverySuccess(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+195 more)

### Community 148 - "features.ts"
Cohesion: 0.09
Nodes (38): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+30 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "checkout-status.ts"
Cohesion: 0.19
Nodes (11): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus(), statusForms, assertCompleteStatusTrace(), passive (+3 more)

### Community 151 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (54): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+46 more)

### Community 152 - "follow-up-tools.ts"
Cohesion: 0.09
Nodes (36): cardSchema, commentSchema, followUpReceipt(), FollowUpReceipt, followUpWrite(), FollowUpWrite, id, providerId (+28 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 154 - "qa/assignment.ts"
Cohesion: 0.08
Nodes (38): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, hasPendingDelivery(), resumeAfterSignIn() (+30 more)

### Community 155 - "validation-recheck.ts"
Cohesion: 0.17
Nodes (26): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+18 more)

### Community 156 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (48): ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody(), ObservedPR, readOpenPRs() (+40 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 160 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "CommandFailure"
Cohesion: 0.07
Nodes (38): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+30 more)

### Community 163 - "workflow-log/capture.ts"
Cohesion: 0.11
Nodes (28): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory (+20 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+7 more)

### Community 165 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 166 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): archiveOldReports(), RETAINED_REPORTS, assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext, archiveByMonth(), archiveHistory() (+3 more)

### Community 167 - "retry-publication.ts"
Cohesion: 0.17
Nodes (11): Attempt, commit, date, files, id, pull, ref, refresh (+3 more)

### Community 168 - "deploy.ts"
Cohesion: 0.08
Nodes (58): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), ControllerEffects, DEPLOY_PROJECT (+50 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.16
Nodes (19): Bound, claudeScopeParser(), claudeSessionScope(), recordLink(), scopeMatches(), LiveSession, CODEX_ROLLOUTS, contextReaders() (+11 more)

### Community 172 - "MaintenanceRun"
Cohesion: 0.08
Nodes (51): ProducedIssue, captureFollowUpFailure(), missingFollowUpReport(), originalFollowUp(), check(), requireEvidence(), stoppedFollowUpWithoutReport(), readFollowUpOperations() (+43 more)

### Community 173 - "remove-candidate.ts"
Cohesion: 0.16
Nodes (23): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+15 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.14
Nodes (22): readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertSourceReviewCommand() (+14 more)

### Community 175 - "qa-diagnostics.ts"
Cohesion: 0.12
Nodes (25): Candidate, ancestry, deferred, nodeCases(), observedCases(), pass, plan, position (+17 more)

### Community 176 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 177 - "open-issue-list.ts"
Cohesion: 0.40
Nodes (5): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES

### Community 178 - "observeAutomaticReturn"
Cohesion: 1.00
Nodes (4): observeAutomaticReturn(), recheck(), recordMove(), stopOnMove()

### Community 180 - "team-conversation-pump.ts"
Cohesion: 0.06
Nodes (58): assertConversationReadback(), consultDeliveryTeam(), Result, validateDiscussionHelp(), pump(), collectCTOFacts(), currentCitations(), Fact (+50 more)

### Community 181 - "Store"
Cohesion: 0.03
Nodes (139): ConversationRetry, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+131 more)

### Community 183 - "Goals.tsx"
Cohesion: 0.12
Nodes (24): GoalProgress, officeDate(), SendMessage, CTOReview(), goalState, DailyCTO(), GoalHistory(), load() (+16 more)

### Community 184 - "repair.ts"
Cohesion: 0.07
Nodes (70): Source, safeOrigin(), Checks, ChecksForHead, labels, Observation, observations(), terminal (+62 more)

### Community 185 - "github-delivery.ts"
Cohesion: 0.04
Nodes (107): queueMergeNotice(), BasePreflightBoardRetry, writerRestartInstruction(), WRITER_STAGES, writerRestartCounts(), assertNoModelFallback(), findingsBlock(), BOARD_RULE (+99 more)

### Community 186 - "sanitize"
Cohesion: 0.11
Nodes (21): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts(), snapshot(), snapshotText(), AFTER_JSON_ESCAPE (+13 more)

### Community 187 - "knowledge.ts"
Cohesion: 0.04
Nodes (125): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+117 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "workflow-audit/audit.ts"
Cohesion: 0.10
Nodes (35): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+27 more)

### Community 190 - "proof-comment.ts"
Cohesion: 0.22
Nodes (19): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+11 more)

### Community 191 - "reconcile-ci-diagnosis.ts"
Cohesion: 0.14
Nodes (32): verifyMergeActions(), verifiedSuccessorForCloseout(), assertNoCIAuditConflict(), Audit, completedCIAuditReaders(), decision(), retainCIAudits(), ghLogCacheEvidence() (+24 more)

### Community 193 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 194 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 196 - "lessons-view.ts"
Cohesion: 0.32
Nodes (11): OfficeProposal, RetrospectiveRecord, WeeklyRollup, Group, summarize(), LessonsView, lessonsView(), newest() (+3 more)

### Community 198 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "work.ts"
Cohesion: 0.12
Nodes (22): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+14 more)

### Community 202 - "delivery-scratch.ts"
Cohesion: 0.24
Nodes (13): cleanOne(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry, detachedPath() (+5 more)

### Community 203 - "project-holds.ts"
Cohesion: 0.07
Nodes (40): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), defaultPickupStatus() (+32 more)

### Community 204 - "time-scope.ts"
Cohesion: 0.06
Nodes (56): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+48 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 207 - "HistoryRefusal"
Cohesion: 0.08
Nodes (48): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+40 more)

### Community 210 - "verified-ci-retry.ts"
Cohesion: 0.15
Nodes (19): assertQualitySourceBound(), Binding, entry, inventory, qualityBytes(), qualityScriptEvidence(), Read, sha (+11 more)

### Community 211 - "accessibility-sources.ts"
Cohesion: 0.04
Nodes (104): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assignedAsExpected() (+96 more)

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

### Community 219 - "create-candidate.ts"
Cohesion: 0.12
Nodes (25): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+17 more)

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 228 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 239 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 243 - "ref_node_child_process"
Cohesion: 0.13
Nodes (11): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), file, folder, logs, root (+3 more)

### Community 250 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `.emit`, `deliveryInputSha256`, `officeTime`, `weekly-rollup.ts`, `write-boundary.ts`, `intent.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `accept-stage-result.ts`, `StageResult`, `index.ts`, `assertDeliveryMayMutate`, `vendor-readback-action.ts`, `promotion-pr.ts`, `activeEffectId`, `enrollment-gate.ts`, `incidents/routes.ts`, `.getEffect`, `ticket-evidence.ts`, `github.ts`, `.save`, `incidents.ts`, `EffectIntent`, `effect.ts`, `resume-arrivals.ts`, `digest`, `ref_node_sqlite`, `retrieval.ts`, `marker-correction.ts`, `investigations/ledger.ts`, `assignment-prompt.ts`, `qa-process.ts`, `redactEvidence`, `scheduled-captures.ts`, `original-git.ts`, `supplemental-assignment.ts`, `admit-improvement.ts`, `ref_node_path`, `stopped-record.ts`, `agents.ts`, `Engine`, `delivery-task.ts`, `Ticket`, `cms-handoff/capture.ts`, `indeterminate`, `record-push.ts`, `github-readiness.ts`, `owner-merged-stopped.ts`, `ticket-stage-runner.ts`, `command`, `route-activation.ts`, `Execute`, `coordination.ts`, `scheduler.ts`, `delivery-retry.ts`, `authorization.ts`, `observe-reservations.ts`, `closeout.ts`, `conversations/conversations.ts`, `shared.ts`, `scheduled-work.ts`, `trial-comment.ts`, `.transaction`, `run.ts`, `it-specialist.ts`, `trial-pr-edit.ts`, `brain/brain-maintenance.ts`, `project-graphql.ts`, `process.ts`, `owned-artifact.ts`, `read-only-stop.ts`, `pr-metadata.ts`, `GitHubDelivery`, `control-store.ts`, `native-claim-refusals.ts`, `identity-runtime.ts`, `ref_node_crypto`, `worker-runtime.ts`, `service-health.ts`, `follow-up-alerts.ts`, `cms-handoff/ledger.ts`, `state-parts.ts`, `handsOff`, `failed-native-archive.ts`, `app-config.ts`, `GitHubOperations`, `assessment.ts`, `currentAssignment`, `covered-alert/observe.ts`, `deploy-command.ts`, `ref_zod`, `checkout-ownership.ts`, `delivery-evidence.ts`, `inventory-startup-wait.ts`, `observe-github-merges.ts`, `return-to-pickup.ts`, `OfficeProject`, `board-preflight.ts`, `continue-access-only-plan.ts`, `ProjectProgress`, `http/commands.ts`, `session-bridge.ts`, `maintenance/maintenance.ts`, `offices.ts`, `cost-ledger.ts`, `judge-resumes.ts`, `holdReason`, `blocker-followups.ts`, `qa/assignment.ts`, `validation-recheck.ts`, `poll-timings.ts`, `pr-observation-graphql.ts`, `source-comparison-packet.ts`, `workflow-log/capture.ts`, `deploy.ts`, `MaintenanceRun`, `remove-candidate.ts`, `source-review-boundary.ts`, `it-request.ts`, `team-conversation-pump.ts`, `github-delivery.ts`, `sanitize`, `knowledge.ts`, `workflow-audit/audit.ts`, `proof-comment.ts`, `reconcile-ci-diagnosis.ts`, `delivery-scratch.ts`, `project-holds.ts`, `time-scope.ts`, `HistoryRefusal`, `accessibility-sources.ts`, `create-candidate.ts`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Should `.emit` be split into smaller, more focused modules?**
  _Cohesion score 0.034830282996049344 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `board-preflight.ts`, `deliveryInputSha256`, `officeTime`, `intent.ts`, `resume-arrivals.ts`, `accept-stage-result.ts`, `StageResult`, `release-marker-policy.ts`, `http/commands.ts`, `assertDeliveryMayMutate`, `maintenance/maintenance.ts`, `vendor-readback-action.ts`, `activeEffectId`, `holdReason`, `follow-up-tools.ts`, `github.ts`, `validation-recheck.ts`, `effect.ts`, `resume-arrivals.ts`, `retrieval.ts`, `marker-correction.ts`, `investigations/ledger.ts`, `qa-process.ts`, `MaintenanceRun`, `remove-candidate.ts`, `supplemental-assignment.ts`, `ref_node_path`, `Store`, `github-delivery.ts`, `knowledge.ts`, `record-push.ts`, `github-readiness.ts`, `workflow-audit/audit.ts`, `reconcile-ci-diagnosis.ts`, `Execute`, `authorization.ts`, `conversations/conversations.ts`, `scheduled-work.ts`, `it-specialist.ts`, `trial-pr-edit.ts`, `accessibility-sources.ts`, `pr-metadata.ts`, `GitHubDelivery`, `create-candidate.ts`, `native-claim-refusals.ts`, `worker-runtime.ts`, `cms-handoff/ledger.ts`, `failed-native-archive.ts`, `assessment.ts`, `wiki-check.ts`, `currentAssignment`, `covered-alert/observe.ts`, `ref_zod`, `delivery-evidence.ts`, `return-to-pickup.ts`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `deliveryInputSha256` be split into smaller, more focused modules?**
  _Cohesion score 0.04355574565155403 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `Store` to `.emit`, `deliveryInputSha256`, `board-preflight.ts`, `ProjectProgress`, `officeTime`, `run-retrospective.ts`, `resume-arrivals.ts`, `accept-stage-result.ts`, `StageResult`, `http/commands.ts`, `metered-runner.ts`, `assertDeliveryMayMutate`, `vendor-readback-action.ts`, `Outbox.tsx`, `activeEffectId`, `holdReason`, `enrollment-gate.ts`, `index.tsx`, `github.ts`, `validation-recheck.ts`, `effect.ts`, `resume-arrivals.ts`, `digest`, `workflow-log/capture.ts`, `marker-correction.ts`, `qa-process.ts`, `redactEvidence`, `remove-candidate.ts`, `original-git.ts`, `supplemental-assignment.ts`, `ref_node_path`, `team-conversation-pump.ts`, `agents.ts`, `Engine`, `delivery-task.ts`, `github-delivery.ts`, `record-push.ts`, `github-readiness.ts`, `proof-comment.ts`, `ticket-stage-runner.ts`, `owner-merged-stopped.ts`, `workflow-audit/audit.ts`, `Execute`, `readArtifact`, `coordination.ts`, `scheduler.ts`, `delivery-retry.ts`, `reconcile-ci-diagnosis.ts`, `observe-reservations.ts`, `delivery-scratch.ts`, `closeout.ts`, `project-holds.ts`, `authorization.ts`, `scheduled-work.ts`, `HistoryRefusal`, `shared.ts`, `verified-ci-retry.ts`, `it-specialist.ts`, `project-graphql.ts`, `create-candidate.ts`, `GitHubDelivery`, `native-claim-refusals.ts`, `worker-runtime.ts`, `follow-up-alerts.ts`, `handsOff`, `assessment.ts`, `currentAssignment`, `covered-alert/observe.ts`, `checkout-ownership.ts`, `delivery-evidence.ts`, `scan.ts`, `observe-github-merges.ts`, `return-to-pickup.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `AssignmentKnowledge.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13368983957219252 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.047734326505276224 - nodes in this community are weakly interconnected._