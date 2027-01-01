# Graph Report - the-office  (2027-01-01)

## Corpus Check
- 2102 files · ~975,248 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11652 nodes · 56364 edges · 223 communities (215 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1578 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `399255a0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Execute
- publish-metadata.ts
- Conversation.tsx
- officeTime
- checkedProjectKey
- write-boundary.ts
- intent.ts
- run-retrospective.ts
- resume-arrivals.ts
- accept-stage-result.ts
- deliveryInputSha256
- recovery-read-scope.ts
- call-scope.ts
- index.ts
- metadata-recheck-cards.ts
- retrospective-subject.ts
- promotion-pr.ts
- Outbox.tsx
- board-write.ts
- security.ts
- App.tsx
- pipeline/dependencies.ts
- incidents/routes.ts
- index.tsx
- .save
- deploy-plan.ts
- ticket-evidence.ts
- github-check-selection.ts
- .save
- readBoundedBytesNoFollowSync
- incidents.ts
- github/issue-publication.ts
- activeEffectId
- ref_node_crypto
- PeoplePanel.tsx
- digest
- rate-limit-samples.ts
- ref_node_sqlite
- knowledge.ts
- projects.ts
- currentAssignment
- investigations/ledger.ts
- worker-runtime.ts
- knowledge/routes.ts
- stopped-record.ts
- scheduled-captures.ts
- original-git.ts
- supplemental-assignment.ts
- cx
- admit-improvement.ts
- Ticket
- MapView.tsx
- credential-spans.ts
- features/workflow.ts
- owned-artifact.ts
- notifications.ts
- delivery-task.ts
- agents.ts
- refresh-issue-state.cjs
- cms-handoff/capture.ts
- indeterminate
- write-credential-scope.ts
- bot-redo/reconcile.ts
- metadata-admission.ts
- ticket-stage-runner.ts
- display-check.ts
- route-activation.ts
- source-scan-archive.ts
- vendor-issue.ts
- writer-admission.ts
- coordination-pump.ts
- delivery-retry.ts
- sanitize
- observe-reservations.ts
- publish-pr.ts
- conversations/conversations.ts
- useOfficePreferences.ts
- ITFollowUps.tsx
- scheduled-work.ts
- trial-pr-edit.ts
- provider-observation.ts
- run.ts
- enqueueRequest
- controller-runtime.ts
- MaintenanceRun
- project-graphql.ts
- process.ts
- architecture/audit.ts
- run-cost.ts
- read-only-stop.ts
- pr-metadata.ts
- TicketJob
- restart-writer.ts
- publish-refresh.cjs
- delivery-progress.ts
- identity-runtime.ts
- features/commands.ts
- remove-candidate.ts
- service-health.ts
- shared.ts
- session-inventory-worker.ts
- daily-cto.ts
- http/commands.ts
- state-parts.ts
- assignment-poll.ts
- failed-native-archive.ts
- resolve-recipient.ts
- .getEffect
- sign-in-unpark.ts
- run-accounting.ts
- snapshot-stores.ts
- draft-card.ts
- covered-alert/observe.ts
- recorded-gh-command.ts
- deploy-command.ts
- ref_zod
- command-registry.ts
- draft-provenance.ts
- on-merge-sync.cjs
- delivery-evidence.ts
- merge-wiki-sync.cjs
- scan.ts
- detail-html.cjs
- redact-evidence.ts
- SessionBridge
- observe-github-merges.ts
- .emit
- project-bindings.ts
- board-preflight.ts
- audit-plan-candidates.cjs
- retry-entry.ts
- quota-writer-attribution.ts
- call-ledger.ts
- restoreInPlace
- wait-idle.ts
- TelemetryPanel.tsx
- release-marker-policy.ts
- session-context-client.ts
- module-facts.ts
- launch-profile.ts
- Store
- session-bridge.ts
- maintenance/maintenance.ts
- offices.ts
- cost-ledger.ts
- archive-plan.cjs
- judge-resumes.ts
- GitHubDelivery
- QuestionStepper.tsx
- session-context-file.ts
- local-history.ts
- blocker-followups.ts
- historical-follow-up.ts
- harness-baseline.ts
- qa/assignment.ts
- github-readiness.ts
- poll-timings.ts
- pr-observation-graphql.ts
- routing.cjs
- compare-handoffs.ts
- telemetry/report.ts
- plans.cjs
- spawn-command.ts
- workflow-log/capture.ts
- session-context-file.ts
- telemetry.ts
- DeploymentFence
- retry-publication.ts
- deploy.ts
- Execute
- interrupted-work-recovery.ts
- session-scope.ts
- pre-tool-vendor-readback.ts
- pr-body.ts
- source-review-boundary.ts
- paired-tests.ts
- it-request.ts
- engine.ts
- observeAutomaticReturn
- packed-consumer-pnpm.ts
- goal-reviews.ts
- github-delivery.ts
- project-settings-summary.ts
- pre-push-boundary.ts
- repair.ts
- observe-prs.ts
- transport.ts
- observed.ts
- reconcile-merges.cjs
- workflow-audit/audit.ts
- codex-rollout.ts
- reconcile-ci-diagnosis.ts
- metadata-park-words.ts
- validate_wiki_pr_body.cjs
- windowFor
- commit-object.ts
- provider-email.ts
- stop-reason.ts
- session-snapshot-cleanup.ts
- incident-command.ts
- plan-competition.ts
- work.ts
- delivery-scratch.ts
- project-policy.ts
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
- qa-plan-retry.ts
- slack-supersession.ts
- common.cjs
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts
- ref_node_child_process

## God Nodes (most connected - your core abstractions)
1. `Store` - 820 edges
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
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `Finding` --calls--> `workKey()`  [EXTRACTED]
  server/incidents/action-facts.ts → src/contracts/work.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/preparation-checks.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/readiness/preparation-checks.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/stage-reconciliation.ts -> server/delivery/readiness/preparation-checks.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/conversations/notifications.ts -> server/leadership/send-goal-notice.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 3-file cycle: `server/conversations/notifications.ts -> server/maintenance/brain/send-maintenance-notice.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 3-file cycle: `server/delivery/board/base-preflight-status.ts -> server/delivery/board/read-status-effect.ts -> server/delivery/board/lane-effect.ts -> server/delivery/board/base-preflight-status.ts`
- 3-file cycle: `server/office/project-bindings.ts -> server/office/projects.ts -> server/office/ticket-key.ts -> server/office/project-bindings.ts`
- 3-file cycle: `server/workers/exit-failure.ts -> server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/exit-failure.ts`
- 4-file cycle: `server/features/delivery-binding.ts -> server/features/enrollment-gate.ts -> server/features/progression/failure.ts -> server/store/effects.ts -> server/features/delivery-binding.ts`

## Communities (223 total, 8 thin omitted)

### Community 0 - "Execute"
Cohesion: 0.05
Nodes (98): Execute, coveredIssueReadback(), closure(), comment(), coveredSubjects(), readBackOrThrow(), adoptDependabot(), AlertIssue (+90 more)

### Community 1 - "publish-metadata.ts"
Cohesion: 0.13
Nodes (43): retainsMetadataAdvisories(), assertAttestedSelection(), CLOSING_LINK_QUERY, queueCorrectedMetadata(), readCorrection(), selection, sha, unpublished() (+35 more)

### Community 2 - "Conversation.tsx"
Cohesion: 0.16
Nodes (17): ChatMarkdown(), Conversation(), send(), ConversationDraft, handoffStatusLabel, itRequest(), ChatMarkdown, MessageText() (+9 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (140): OfficeProposal, RetrospectiveRecord, WeeklyRollup, clockOptions, day, Instant, milliseconds, minutes (+132 more)

### Community 4 - "checkedProjectKey"
Cohesion: 0.08
Nodes (62): assessLessonGap(), assessment, sentence, attemptedFiling(), guidanceExcerpt(), checkExistingWork(), coverageHead(), read() (+54 more)

### Community 5 - "write-boundary.ts"
Cohesion: 0.05
Nodes (61): CommentReceipt, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects (+53 more)

### Community 6 - "intent.ts"
Cohesion: 0.06
Nodes (55): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+47 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (115): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+107 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (107): matchingAdoptionDelivery(), writerOutbox(), coveredAdoption(), jiraQueueProgress(), nextStage(), compareDeliveryJobs(), DeliveryProgress, deliveryRoles (+99 more)

### Community 9 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (88): currentBoundWorker(), OPEN_FINDINGS_STOP, assertDeliveryMayMutate(), legacyRecovery(), park(), RefusalPickupParkFailure, parkUnadmittedMetadata(), HarnessPark (+80 more)

### Community 10 - "deliveryInputSha256"
Cohesion: 0.04
Nodes (127): recoverCompletedQuota(), DECISION_KINDS, needsDecision(), ApproachSchema, assertRecoveredImplementationApproach(), recordJobApproach(), PrerequisitesSchema, quotaWriterReview() (+119 more)

### Community 11 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.07
Nodes (51): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, boardReadFailure(), failed(), githubAuthError(), graphqlCounts() (+43 more)

### Community 13 - "index.ts"
Cohesion: 0.05
Nodes (62): quotaCheck(), resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+54 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (92): ProjectCard, effectIdGuard(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords() (+84 more)

### Community 15 - "retrospective-subject.ts"
Cohesion: 0.09
Nodes (43): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+35 more)

### Community 16 - "promotion-pr.ts"
Cohesion: 0.10
Nodes (41): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+33 more)

### Community 17 - "Outbox.tsx"
Cohesion: 0.09
Nodes (32): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+24 more)

### Community 18 - "board-write.ts"
Cohesion: 0.06
Nodes (92): basePreflightLane(), settledBasePreflightWrite(), basePreflightLaneId(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), hasLaneEffect() (+84 more)

### Community 19 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 20 - "App.tsx"
Cohesion: 0.05
Nodes (78): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf() (+70 more)

### Community 21 - "pipeline/dependencies.ts"
Cohesion: 0.15
Nodes (28): compatible(), dependencyEligibility(), issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites(), prerequisitesMet(), discoveryPrompt() (+20 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (65): ActionFact, actionFacts(), ActionStores, currentContract(), Finding, finding(), readback, Source (+57 more)

### Community 23 - "index.tsx"
Cohesion: 0.04
Nodes (113): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review() (+105 more)

### Community 24 - ".save"
Cohesion: 0.09
Nodes (59): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+51 more)

### Community 25 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (41): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+33 more)

### Community 26 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (36): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+28 more)

### Community 27 - "github-check-selection.ts"
Cohesion: 0.06
Nodes (73): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+65 more)

### Community 28 - ".save"
Cohesion: 0.10
Nodes (43): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+35 more)

### Community 29 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (54): INVENTORY_FILE, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+46 more)

### Community 30 - "incidents.ts"
Cohesion: 0.07
Nodes (57): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), expectedWait(), digest() (+49 more)

### Community 31 - "github/issue-publication.ts"
Cohesion: 0.07
Nodes (28): JiraFeaturePublisher, FeatureError, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody() (+20 more)

### Community 32 - "activeEffectId"
Cohesion: 0.08
Nodes (54): setCardStatus(), accountedWrite(), publishedHead(), sha(), CommentIntent, activeEffectId(), HarnessEffect, harnessEffect() (+46 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.09
Nodes (72): canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume() (+64 more)

### Community 34 - "PeoplePanel.tsx"
Cohesion: 0.10
Nodes (37): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, SendMessage (+29 more)

### Community 35 - "digest"
Cohesion: 0.05
Nodes (106): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, inspectionOverrides(), namedRepairIds(), requireDeliveryAuthority() (+98 more)

### Community 36 - "rate-limit-samples.ts"
Cohesion: 0.09
Nodes (17): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AuthenticationCounters, QuotaGovernor (+9 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (68): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+60 more)

### Community 38 - "knowledge.ts"
Cohesion: 0.05
Nodes (67): read(), assignmentQuery(), brainMaintenance(), PUBLICATION_EVIDENCE, digest(), learningMetrics(), learningSignals(), LessonBrainAudit (+59 more)

### Community 39 - "projects.ts"
Cohesion: 0.06
Nodes (63): AlertContext, assertFeaturePlanningConfig(), FeaturePlanningBindings, escaped(), IntakeBinding, intakeJql(), intakeLocation(), projectListScope() (+55 more)

### Community 40 - "currentAssignment"
Cohesion: 0.04
Nodes (120): readBoundResult(), inspect(), unsettledFor(), placedAfter(), spentPreflightRefusal(), CheckoutMismatch, removeAdoptedClone(), Check (+112 more)

### Community 41 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (37): acceptedCompletionResolution(), APPROVED_REFUSAL, investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest() (+29 more)

### Community 42 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (52): candidateWorkspaceEnvironment(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief (+44 more)

### Community 43 - "knowledge/routes.ts"
Cohesion: 0.06
Nodes (50): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, common, problems, products, relevantNote() (+42 more)

### Community 44 - "stopped-record.ts"
Cohesion: 0.07
Nodes (66): capabilityBlockedReviews(), latestReviews(), WriterEvidence, boundedEvidence(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+58 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (54): admissionBlocker(), automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+46 more)

### Community 46 - "original-git.ts"
Cohesion: 0.12
Nodes (37): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), Git, hasCommit() (+29 more)

### Community 47 - "supplemental-assignment.ts"
Cohesion: 0.08
Nodes (82): actionInputs(), ActionInputs, extract(), changedAction(), pins(), artifactInstructions, artifactTransport, assessMajor() (+74 more)

### Community 48 - "cx"
Cohesion: 0.08
Nodes (64): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+56 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.09
Nodes (54): initiativePolicy, Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches(), improvementEligible() (+46 more)

### Community 50 - "Ticket"
Cohesion: 0.08
Nodes (39): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+31 more)

### Community 51 - "MapView.tsx"
Cohesion: 0.04
Nodes (94): KnowledgeNode, Activity(), AssignmentKnowledge(), Lookup(), BrainWorkspace(), documentText(), DocumentPreview(), empty (+86 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "features/workflow.ts"
Cohesion: 0.07
Nodes (28): featureById(), mutation(), DiscoverySchema, FeatureCommandSchema, FreshDiscoverySchema, FreshPlanSchema, FreshQuestionSchema, HarnessCommand (+20 more)

### Community 54 - "owned-artifact.ts"
Cohesion: 0.16
Nodes (20): BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), contractCli(), Category (+12 more)

### Community 55 - "notifications.ts"
Cohesion: 0.09
Nodes (28): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+20 more)

### Community 56 - "delivery-task.ts"
Cohesion: 0.12
Nodes (23): scratchInstructions(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, Execute, readInstructionsAt(), readSuppliedInstructions(), runsInPrimaryCheckout() (+15 more)

### Community 57 - "agents.ts"
Cohesion: 0.04
Nodes (94): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+86 more)

### Community 58 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (57): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+49 more)

### Community 60 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 61 - "write-credential-scope.ts"
Cohesion: 0.25
Nodes (13): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+5 more)

### Community 62 - "bot-redo/reconcile.ts"
Cohesion: 0.08
Nodes (70): PinCourierCommitHeadMismatch, REBASE, rebaseArgs(), rebaseComment(), belongsTo(), botOf(), matchesRedo(), prefix() (+62 more)

### Community 63 - "metadata-admission.ts"
Cohesion: 0.12
Nodes (39): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), Binding, historyBeforeWrite() (+31 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (89): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+81 more)

### Community 65 - "display-check.ts"
Cohesion: 0.06
Nodes (77): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+69 more)

### Community 66 - "route-activation.ts"
Cohesion: 0.07
Nodes (64): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+56 more)

### Community 67 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (21): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+13 more)

### Community 68 - "vendor-issue.ts"
Cohesion: 0.12
Nodes (25): closingPull(), assignProducedIssue(), Result, Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), repairInPickupLane() (+17 more)

### Community 69 - "writer-admission.ts"
Cohesion: 0.17
Nodes (29): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+21 more)

### Community 70 - "coordination-pump.ts"
Cohesion: 0.13
Nodes (22): MergeNotifications, reconcileNoticeConfirmations(), dependencyCompletionKey(), BrainFollowup, legacy, reconcileContinuations(), historicalReader, nextHistoricalFollowUp() (+14 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (59): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+51 more)

### Community 72 - "sanitize"
Cohesion: 0.06
Nodes (92): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+84 more)

### Community 73 - "observe-reservations.ts"
Cohesion: 0.06
Nodes (94): material(), reservationOutbox(), failedTargetRun(), failing, passing, PushEvidence, PushResult, targetPush() (+86 more)

### Community 74 - "publish-pr.ts"
Cohesion: 0.13
Nodes (29): runHarnessStage(), attestedPredecessor(), correctionHeads(), published(), validCorrectionHistory(), createdContentSha256(), publicationRefs(), bindMetadata() (+21 more)

### Community 75 - "conversations/conversations.ts"
Cohesion: 0.05
Nodes (58): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+50 more)

### Community 76 - "useOfficePreferences.ts"
Cohesion: 0.09
Nodes (20): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+12 more)

### Community 77 - "ITFollowUps.tsx"
Cohesion: 0.12
Nodes (23): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), DailyCTOSummary, deskBlockerSummary(), DeskRecord (+15 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.04
Nodes (89): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), deliverySlot(), closeoutRequestResolved() (+81 more)

### Community 79 - "trial-pr-edit.ts"
Cohesion: 0.06
Nodes (89): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment, readCommentId() (+81 more)

### Community 80 - "provider-observation.ts"
Cohesion: 0.14
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 81 - "run.ts"
Cohesion: 0.12
Nodes (28): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, effectEvidenceRef(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, workerEvidenceRef(), INVOCATION_SOURCE_REFS (+20 more)

### Community 82 - "enqueueRequest"
Cohesion: 0.14
Nodes (22): providerFailure(), boardPreflightCandidate(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), recoverBoardPreflights(), ITContext, recoveryHeld() (+14 more)

### Community 83 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (17): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive() (+9 more)

### Community 84 - "MaintenanceRun"
Cohesion: 0.09
Nodes (31): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+23 more)

### Community 85 - "project-graphql.ts"
Cohesion: 0.06
Nodes (76): recheckBasePreflight(), initialBacklog(), initialManualStart(), Lane, laneName(), MOVABLE, movableLane(), moveLane() (+68 more)

### Community 86 - "process.ts"
Cohesion: 0.06
Nodes (63): approveFeature(), featureItemComplete(), reconcileFeatureCompletion(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+55 more)

### Community 87 - "architecture/audit.ts"
Cohesion: 0.16
Nodes (21): Audit, audit(), browser(), inventory(), sizeLimit, check(), additions(), compare() (+13 more)

### Community 88 - "run-cost.ts"
Cohesion: 0.11
Nodes (22): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+14 more)

### Community 89 - "read-only-stop.ts"
Cohesion: 0.06
Nodes (55): nextAttemptAt(), rerunsInterruptedQA(), officeRefusedQA(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop() (+47 more)

### Community 90 - "pr-metadata.ts"
Cohesion: 0.20
Nodes (19): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+11 more)

### Community 91 - "TicketJob"
Cohesion: 0.05
Nodes (91): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+83 more)

### Community 92 - "restart-writer.ts"
Cohesion: 0.18
Nodes (20): unreplayableQuotaWriter(), writerRestartInstruction(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds() (+12 more)

### Community 93 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 94 - "delivery-progress.ts"
Cohesion: 0.16
Nodes (19): ChangeReader, description(), pendingDeliveryChange(), PendingIntent, Row, failedLookup(), stopInstruction(), Stopped (+11 more)

### Community 95 - "identity-runtime.ts"
Cohesion: 0.08
Nodes (28): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AMBIENT_TOKENS (+20 more)

### Community 96 - "features/commands.ts"
Cohesion: 0.12
Nodes (57): commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), reserveReplacement(), stageBudget(), confirmBrief(), classifyFeatureFailure() (+49 more)

### Community 97 - "remove-candidate.ts"
Cohesion: 0.05
Nodes (61): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), Execute (+53 more)

### Community 98 - "service-health.ts"
Cohesion: 0.08
Nodes (32): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+24 more)

### Community 99 - "shared.ts"
Cohesion: 0.04
Nodes (102): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), metadataParkAction(), ADOPTION_STALLED_MS, backlogPromotionActionFields(), deliveryStopKind(), firstGitHubMailbox() (+94 more)

### Community 100 - "session-inventory-worker.ts"
Cohesion: 0.33
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 101 - "daily-cto.ts"
Cohesion: 0.07
Nodes (24): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest(), DailyResultSchema, FreshDailyResultSchema (+16 more)

### Community 102 - "http/commands.ts"
Cohesion: 0.09
Nodes (34): configureNotices(), noticeState(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMarkerReview(), explainRetirement(), laneRefusal (+26 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.19
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 104 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (122): refreshBacklogPromotionOutbox(), assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold, CheckoutSource, currentCheckoutOwner(), recordCheckoutHold() (+114 more)

### Community 105 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (43): dailyCheckpointRoute(), Project, file, project, root, projectById(), checkFailedNative(), completedClaim() (+35 more)

### Community 106 - "resolve-recipient.ts"
Cohesion: 0.14
Nodes (16): DirectoryConnection, DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search (+8 more)

### Community 107 - ".getEffect"
Cohesion: 0.07
Nodes (41): NOT_LANDED_SETTLE_MS, settleNotLanded(), retirePreparedLinkMove(), GitHubOperations, executeGitHubWrite(), withWriteCredential(), writerRefused(), writerSuccessor() (+33 more)

### Community 108 - "sign-in-unpark.ts"
Cohesion: 0.17
Nodes (19): MAX_SIGN_IN_UNPARKS, waitingStep(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages() (+11 more)

### Community 109 - "run-accounting.ts"
Cohesion: 0.15
Nodes (21): BoundedRead, backfillClaudeCost(), CompletionReader, HELPER_STDOUT_MAX_BYTES, helperAccounting(), claudeAccounting(), codexAccounting(), COMPLETION_MAX_BYTES (+13 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "draft-card.ts"
Cohesion: 0.50
Nodes (6): NOT_AT_TARGET, bindingChanged(), readBackSavedDraftUpdates(), draftCardIntent(), onlyDraftCards(), queuedCardRead()

### Community 112 - "covered-alert/observe.ts"
Cohesion: 0.15
Nodes (27): [id, job, ...extra], project, OwnerCloseoutBoard, assessOriginal(), privatePath(), coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent() (+19 more)

### Community 113 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.08
Nodes (51): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+43 more)

### Community 115 - "ref_zod"
Cohesion: 0.09
Nodes (30): commit, comparison, sha, BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema (+22 more)

### Community 116 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 117 - "draft-provenance.ts"
Cohesion: 0.18
Nodes (19): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+11 more)

### Community 118 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 119 - "delivery-evidence.ts"
Cohesion: 0.19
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

### Community 123 - "redact-evidence.ts"
Cohesion: 0.14
Nodes (16): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), ResumeArrivalsInput, absent(), NEVER_ENABLED (+8 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 126 - ".emit"
Cohesion: 0.03
Nodes (68): currentOutbox(), requeueSpentPreflight(), cleanupDeliveryScratch(), BACKLOG_PROMOTION, alertScanHealth(), Attempt, beginAlertScan(), History (+60 more)

### Community 127 - "project-bindings.ts"
Cohesion: 0.08
Nodes (42): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+34 more)

### Community 128 - "board-preflight.ts"
Cohesion: 0.08
Nodes (67): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+59 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "retry-entry.ts"
Cohesion: 0.30
Nodes (13): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+5 more)

### Community 131 - "quota-writer-attribution.ts"
Cohesion: 0.24
Nodes (13): createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts(), attributedCliVersions (+5 more)

### Community 132 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 133 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 134 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 135 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (42): args, build, buildDisplay, confirmed, TelemetryReport, AzureBuild, BreakdownTable(), CostBar() (+34 more)

### Community 136 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 138 - "module-facts.ts"
Cohesion: 0.24
Nodes (10): browser, contractGlobals(), Dependency, dependencyOf(), definitions(), moduleFacts(), visit(), literal() (+2 more)

### Community 139 - "launch-profile.ts"
Cohesion: 0.27
Nodes (8): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason, DocumentMetadata, KnowledgeDocumentText

### Community 140 - "Store"
Cohesion: 0.03
Nodes (139): recoverCTOInput(), assessmentDomain, hash, payload, row, SessionRoots, WriterStore, acceptedConflictUpdate() (+131 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.11
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 142 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (60): qualify(), CmsFollowUpContext, cmsFollowUpInstructions(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding() (+52 more)

### Community 143 - "offices.ts"
Cohesion: 0.05
Nodes (33): ConversationRetry, reconcileConversation(), QuestionNotifications, LANES, connectInitiative(), CommittedBrain, leadershipContext(), hasUnsavedOfficeMirror() (+25 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.19
Nodes (23): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+15 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (49): citationFault(), SourceVersions, sourceVersions(), dismissalLapse(), invalidateDismissals(), PacketInput, absent(), IncidentChange (+41 more)

### Community 147 - "GitHubDelivery"
Cohesion: 0.03
Nodes (181): closeoutReceipt(), GitHubDelivery, resumeReviewedMerge(), refreshMergeReview(), teamReviewedHead(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+173 more)

### Community 148 - "QuestionStepper.tsx"
Cohesion: 0.13
Nodes (27): FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, FeatureRoundAuthor, OutboxQuestionRound(), send(), draftKey() (+19 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "local-history.ts"
Cohesion: 0.12
Nodes (21): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+13 more)

### Community 151 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (61): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), BacklogPromotionAction (+53 more)

### Community 152 - "historical-follow-up.ts"
Cohesion: 0.09
Nodes (43): ProducedIssue, captureFollowUpFailure(), missingFollowUpReport(), originalFollowUp(), check(), requireEvidence(), stoppedFollowUpWithoutReport(), cardSchema (+35 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 154 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (27): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+19 more)

### Community 155 - "github-readiness.ts"
Cohesion: 0.11
Nodes (54): majorBranch(), openJobOwner(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), automationEffectsRefusal() (+46 more)

### Community 156 - "poll-timings.ts"
Cohesion: 0.13
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (53): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), closingDirectives(), includeBody(), ObservedPR (+45 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 160 - "telemetry/report.ts"
Cohesion: 0.21
Nodes (16): TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.08
Nodes (36): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+28 more)

### Community 163 - "workflow-log/capture.ts"
Cohesion: 0.11
Nodes (28): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory (+20 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 165 - "telemetry.ts"
Cohesion: 0.18
Nodes (11): comparable(), EvidenceOutcome, recordRunEvidence(), summary(), CostCompleteness, CostEntry, CostLedgerState, RunAccounting (+3 more)

### Community 166 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 167 - "retry-publication.ts"
Cohesion: 0.18
Nodes (10): Attempt, commit, date, files, id, pull, ref, refresh (+2 more)

### Community 168 - "deploy.ts"
Cohesion: 0.08
Nodes (61): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+53 more)

### Community 169 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 170 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.18
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), recordLink(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation (+9 more)

### Community 172 - "pre-tool-vendor-readback.ts"
Cohesion: 0.09
Nodes (36): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+28 more)

### Community 173 - "pr-body.ts"
Cohesion: 0.31
Nodes (10): creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR(), PRContent (+2 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.20
Nodes (17): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget() (+9 more)

### Community 175 - "paired-tests.ts"
Cohesion: 0.08
Nodes (41): HarnessControl, withHarnessWork(), ancestry, deferred, nodeCases(), observedCases(), pass, plan (+33 more)

### Community 176 - "it-request.ts"
Cohesion: 0.16
Nodes (36): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+28 more)

### Community 177 - "engine.ts"
Cohesion: 0.04
Nodes (41): timeout, rememberProviderRecoverySuccess(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project (+33 more)

### Community 178 - "observeAutomaticReturn"
Cohesion: 1.00
Nodes (4): observeAutomaticReturn(), recheck(), recordMove(), stopOnMove()

### Community 180 - "goal-reviews.ts"
Cohesion: 0.09
Nodes (36): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, dailyGoalCoverage(), repeats(), boundedIntake() (+28 more)

### Community 181 - "github-delivery.ts"
Cohesion: 0.03
Nodes (120): BasePreflightBoardRetry, readBoundRecovery(), assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), admitPublisherRecovery(), findingsBlock(), metadataCarriedAdvisoryIds() (+112 more)

### Community 182 - "project-settings-summary.ts"
Cohesion: 0.24
Nodes (10): autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, projectSettingsSummary(), ProjectBindings (+2 more)

### Community 183 - "pre-push-boundary.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 184 - "repair.ts"
Cohesion: 0.07
Nodes (72): jsonText(), Source, workResults(), safeOrigin(), Checks, ChecksForHead, labels, Observation (+64 more)

### Community 185 - "observe-prs.ts"
Cohesion: 0.13
Nodes (29): resumeProviderReviews(), observe(), checksReadAgain(), inspectTarget(), oid(), proveAdvance(), publisherBase(), publisherTarget() (+21 more)

### Community 186 - "transport.ts"
Cohesion: 0.20
Nodes (10): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, descriptorEnd(), validExtraFields() (+2 more)

### Community 187 - "observed.ts"
Cohesion: 0.05
Nodes (88): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+80 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (44): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+36 more)

### Community 190 - "codex-rollout.ts"
Cohesion: 0.29
Nodes (9): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+1 more)

### Community 191 - "reconcile-ci-diagnosis.ts"
Cohesion: 0.07
Nodes (49): verifyMergeActions(), file, run, runs, safeComparison(), sha, time, verifySuccessorRun() (+41 more)

### Community 192 - "metadata-park-words.ts"
Cohesion: 0.38
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 193 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 194 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 195 - "commit-object.ts"
Cohesion: 0.42
Nodes (8): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), verifyReword(), withParent()

### Community 196 - "provider-email.ts"
Cohesion: 0.28
Nodes (8): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user

### Community 197 - "stop-reason.ts"
Cohesion: 0.38
Nodes (5): Counts, planningCheck, planningHold, stopReason(), recordDeclineStop()

### Community 198 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 199 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 200 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 201 - "work.ts"
Cohesion: 0.06
Nodes (49): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+41 more)

### Community 202 - "delivery-scratch.ts"
Cohesion: 0.24
Nodes (13): cleanOne(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry, detachedPath() (+5 more)

### Community 203 - "project-policy.ts"
Cohesion: 0.15
Nodes (16): publisherReviewEvidence(), ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait() (+8 more)

### Community 204 - "time-scope.ts"
Cohesion: 0.16
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 207 - "HistoryRefusal"
Cohesion: 0.10
Nodes (44): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryLimits, historyLimits, HistoryRefusal, MiB (+36 more)

### Community 210 - "verified-ci-retry.ts"
Cohesion: 0.14
Nodes (22): shaPattern, assertQualitySourceBound(), Binding, entry, inventory, qualityBytes(), qualityScriptEvidence(), Read (+14 more)

### Community 211 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (99): previouslyAssigned(), original(), baseline, BaselineClaim, checkSourceComparison(), actionable(), affectedScopes, assignedAsExpected() (+91 more)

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

### Community 243 - "ref_node_child_process"
Cohesion: 0.11
Nodes (16): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), full(), pathsFromDiff(), selectPaths() (+8 more)

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `Execute`, `checkedProjectKey`, `write-boundary.ts`, `intent.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `accept-stage-result.ts`, `deliveryInputSha256`, `index.ts`, `metadata-recheck-cards.ts`, `retrospective-subject.ts`, `promotion-pr.ts`, `board-write.ts`, `pipeline/dependencies.ts`, `incidents/routes.ts`, `.save`, `ticket-evidence.ts`, `.save`, `github/issue-publication.ts`, `activeEffectId`, `ref_node_crypto`, `digest`, `ref_node_sqlite`, `knowledge.ts`, `currentAssignment`, `investigations/ledger.ts`, `worker-runtime.ts`, `knowledge/routes.ts`, `stopped-record.ts`, `scheduled-captures.ts`, `original-git.ts`, `supplemental-assignment.ts`, `admit-improvement.ts`, `Ticket`, `features/workflow.ts`, `owned-artifact.ts`, `notifications.ts`, `delivery-task.ts`, `agents.ts`, `cms-handoff/capture.ts`, `indeterminate`, `write-credential-scope.ts`, `bot-redo/reconcile.ts`, `metadata-admission.ts`, `ticket-stage-runner.ts`, `display-check.ts`, `route-activation.ts`, `vendor-issue.ts`, `writer-admission.ts`, `coordination-pump.ts`, `delivery-retry.ts`, `sanitize`, `observe-reservations.ts`, `publish-pr.ts`, `conversations/conversations.ts`, `ITFollowUps.tsx`, `scheduled-work.ts`, `trial-pr-edit.ts`, `provider-observation.ts`, `run.ts`, `enqueueRequest`, `controller-runtime.ts`, `MaintenanceRun`, `project-graphql.ts`, `process.ts`, `read-only-stop.ts`, `pr-metadata.ts`, `TicketJob`, `restart-writer.ts`, `delivery-progress.ts`, `identity-runtime.ts`, `features/commands.ts`, `remove-candidate.ts`, `daily-cto.ts`, `http/commands.ts`, `state-parts.ts`, `assignment-poll.ts`, `failed-native-archive.ts`, `resolve-recipient.ts`, `.getEffect`, `sign-in-unpark.ts`, `run-accounting.ts`, `draft-card.ts`, `covered-alert/observe.ts`, `ref_zod`, `draft-provenance.ts`, `delivery-evidence.ts`, `redact-evidence.ts`, `SessionBridge`, `observe-github-merges.ts`, `.emit`, `project-bindings.ts`, `board-preflight.ts`, `retry-entry.ts`, `session-bridge.ts`, `maintenance/maintenance.ts`, `offices.ts`, `cost-ledger.ts`, `judge-resumes.ts`, `GitHubDelivery`, `blocker-followups.ts`, `historical-follow-up.ts`, `github-readiness.ts`, `poll-timings.ts`, `pr-observation-graphql.ts`, `workflow-log/capture.ts`, `telemetry.ts`, `deploy.ts`, `Execute`, `interrupted-work-recovery.ts`, `pre-tool-vendor-readback.ts`, `pr-body.ts`, `source-review-boundary.ts`, `paired-tests.ts`, `it-request.ts`, `engine.ts`, `goal-reviews.ts`, `github-delivery.ts`, `observed.ts`, `reconcile-ci-diagnosis.ts`, `delivery-scratch.ts`, `time-scope.ts`, `HistoryRefusal`, `accessibility-sources.ts`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `Execute` be split into smaller, more focused modules?**
  _Cohesion score 0.05385674931129476 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `board-preflight.ts`, `Execute`, `retry-entry.ts`, `publish-metadata.ts`, `officeTime`, `run-retrospective.ts`, `resume-arrivals.ts`, `accept-stage-result.ts`, `deliveryInputSha256`, `Store`, `call-scope.ts`, `metadata-recheck-cards.ts`, `retrospective-subject.ts`, `Outbox.tsx`, `board-write.ts`, `GitHubDelivery`, `pipeline/dependencies.ts`, `github-check-selection.ts`, `github-readiness.ts`, `activeEffectId`, `ref_node_crypto`, `digest`, `workflow-log/capture.ts`, `currentAssignment`, `interrupted-work-recovery.ts`, `knowledge/routes.ts`, `stopped-record.ts`, `pr-body.ts`, `original-git.ts`, `paired-tests.ts`, `supplemental-assignment.ts`, `goal-reviews.ts`, `github-delivery.ts`, `delivery-task.ts`, `observe-prs.ts`, `bot-redo/reconcile.ts`, `reconcile-ci-diagnosis.ts`, `metadata-admission.ts`, `ticket-stage-runner.ts`, `writer-admission.ts`, `stop-reason.ts`, `delivery-retry.ts`, `plan-competition.ts`, `observe-reservations.ts`, `delivery-scratch.ts`, `publish-pr.ts`, `sanitize`, `coordination-pump.ts`, `scheduled-work.ts`, `HistoryRefusal`, `verified-ci-retry.ts`, `enqueueRequest`, `project-graphql.ts`, `restart-writer.ts`, `delivery-progress.ts`, `remove-candidate.ts`, `shared.ts`, `assignment-poll.ts`, `sign-in-unpark.ts`, `draft-card.ts`, `covered-alert/observe.ts`, `ref_zod`, `draft-provenance.ts`, `delivery-evidence.ts`, `scan.ts`, `observe-github-merges.ts`, `.emit`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `publish-metadata.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12655367231638417 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `Execute`, `publish-metadata.ts`, `retry-entry.ts`, `board-preflight.ts`, `quota-writer-attribution.ts`, `write-boundary.ts`, `intent.ts`, `run-retrospective.ts`, `release-marker-policy.ts`, `accept-stage-result.ts`, `deliveryInputSha256`, `Store`, `metadata-recheck-cards.ts`, `maintenance/maintenance.ts`, `board-write.ts`, `GitHubDelivery`, `blocker-followups.ts`, `historical-follow-up.ts`, `github-check-selection.ts`, `github-readiness.ts`, `ref_node_sqlite`, `knowledge.ts`, `currentAssignment`, `worker-runtime.ts`, `pre-tool-vendor-readback.ts`, `pr-body.ts`, `supplemental-assignment.ts`, `github-delivery.ts`, `observed.ts`, `workflow-audit/audit.ts`, `metadata-admission.ts`, `reconcile-ci-diagnosis.ts`, `sanitize`, `publish-pr.ts`, `conversations/conversations.ts`, `scheduled-work.ts`, `trial-pr-edit.ts`, `accessibility-sources.ts`, `MaintenanceRun`, `project-graphql.ts`, `pr-metadata.ts`, `TicketJob`, `remove-candidate.ts`, `shared.ts`, `failed-native-archive.ts`, `covered-alert/observe.ts`, `draft-provenance.ts`, `delivery-evidence.ts`, `.emit`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05033763044812769 - nodes in this community are weakly interconnected._
- **Should `checkedProjectKey` be split into smaller, more focused modules?**
  _Cohesion score 0.07949412827461608 - nodes in this community are weakly interconnected._