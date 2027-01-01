# Graph Report - the-office  (2027-01-01)

## Corpus Check
- 2106 files · ~975,336 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11656 nodes · 56379 edges · 210 communities (203 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1577 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a0cadcf1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dependency-bots/adopt.ts
- publish-pr.ts
- AssignmentKnowledge.tsx
- officeTime
- checkedProjectKey
- github/issue-publication.ts
- intent.ts
- run-retrospective.ts
- resume-arrivals.ts
- weekly-rollup.ts
- decide-review.ts
- LessonReviewActions.tsx
- recovery-read-scope.ts
- index.ts
- assertDeliveryMayMutate
- retrospective-subject.ts
- promotion-pr.ts
- OfficeSnapshot
- .getEffect
- credential-spans.ts
- cx
- enrollment-gate.ts
- incidents/routes.ts
- index.tsx
- .save
- service-plist.ts
- ticket-evidence.ts
- selectCurrentChecks
- .save
- review-dependencies.ts
- incidents.ts
- jira-azure/issue-publication.ts
- queue-repairs.ts
- resume-arrivals.ts
- PeoplePanel.tsx
- assessDeliveryEligibility
- setup-stop-cap.ts
- ref_node_sqlite
- knowledge.ts
- local-config.ts
- marker-correction.ts
- blocker-followups.ts
- worker-runtime.ts
- http/commands.ts
- stopped-record.ts
- scheduled-captures.ts
- original-git.ts
- supplemental-assignment.ts
- cx
- admit-improvement.ts
- Ticket
- MapView.tsx
- credential-spans.ts
- agents.ts
- ref_node_crypto
- continue-unsealed-qa.ts
- fresh-instructions.ts
- jira-stage.ts
- refresh-issue-state.cjs
- cms-handoff/capture.ts
- indeterminate
- delivery-repairs.ts
- bot-redo/reconcile.ts
- readiness/failed-check-diagnosis.ts
- ticket-stage-runner.ts
- command
- write-boundary.ts
- source-scan-archive.ts
- vendor-handoff.ts
- coordination.ts
- writerSuccessor
- delivery-retry.ts
- sanitize
- observe-reservations.ts
- owner-merged-stopped.ts
- conversations/conversations.ts
- preferences-store.ts
- accept-retrospective.ts
- scheduled-work.ts
- trial-pr-edit.ts
- vendor-readback-action.ts
- run.ts
- it-specialist.ts
- verify-covered-alert.ts
- maintenance/maintenance.ts
- StageResult
- features/workflow.ts
- architecture/audit.ts
- telemetry.ts
- read-only-stop.ts
- contracts/write-identity.ts
- covered-alert/observe.ts
- restart-writer.ts
- ref_node_child_process
- pnpm-age-violation.ts
- installation-token.ts
- offices.ts
- remove-candidate.ts
- service-health.ts
- Mailbox.tsx
- prewriter.ts
- scheduler.ts
- cms-handoff/selection.ts
- control-store.ts
- handsOff
- failed-native-files.ts
- resolve-recipient.ts
- reconcileGitHubWrite
- resume-after-sign-in.ts
- run-accounting.ts
- snapshot-stores.ts
- bareSpans
- alert-issue.ts
- recorded-gh-command.ts
- ref_node_fs
- ref_zod
- command-registry.ts
- draft-provenance.ts
- on-merge-sync.cjs
- native-claim-refusals.ts
- merge-wiki-sync.cjs
- assignment-poll-interval.ts
- detail-html.cjs
- create-candidate.ts
- SessionBridge
- observe-github-merges.ts
- assignment-poll.ts
- OfficeProject
- board-preflight.ts
- audit-plan-candidates.cjs
- json-layers.ts
- quota-writer-attribution.ts
- security.ts
- .emit
- bare-value.ts
- TelemetryPanel.tsx
- release-marker-policy.ts
- session-context-client.ts
- module-facts.ts
- wiki-check.ts
- shared.ts
- session-bridge.ts
- projectPolicy
- Offices
- cost-ledger.ts
- archive-plan.cjs
- judge-resumes.ts
- digest
- features.ts
- session-context-file.ts
- jira-attempts.ts
- handoff-admission.ts
- follow-up-tools.ts
- harness-baseline.ts
- change-scope.ts
- validation-recheck.ts
- poll-timings.ts
- pr-observation-graphql.ts
- routing.cjs
- compare-handoffs.ts
- telemetry/report.ts
- plans.cjs
- process.ts
- workflow-log/capture.ts
- session-context-file.ts
- continue-access-only-plan.ts
- DeploymentFence
- action-maintenance.ts
- deploy.ts
- merge-reads.cjs
- session-scope.ts
- MaintenanceRun
- source-review-boundary.ts
- qa-diagnostics.ts
- it-request.ts
- github.ts
- daily-cto.ts
- github-delivery.ts
- pre-push-boundary.ts
- scan.ts
- excerpts.ts
- observed.ts
- reconcile-merges.cjs
- workflow-audit/audit.ts
- codex-rollout.ts
- metadata-park-words.ts
- validate_wiki_pr_body.cjs
- session-snapshot-cleanup.ts
- verify-incident.ts
- work.ts
- delivery-scratch.ts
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
- ref_node_url

## God Nodes (most connected - your core abstractions)
1. `Store` - 821 edges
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
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/readiness/preparation-checks.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/stage-reconciliation.ts -> server/delivery/readiness/preparation-checks.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/conversations/notifications.ts -> server/leadership/send-goal-notice.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 3-file cycle: `server/conversations/notifications.ts -> server/maintenance/brain/send-maintenance-notice.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 3-file cycle: `server/office/project-bindings.ts -> server/office/projects.ts -> server/office/ticket-key.ts -> server/office/project-bindings.ts`
- 3-file cycle: `server/workers/exit-failure.ts -> server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/exit-failure.ts`

## Communities (210 total, 7 thin omitted)

### Community 0 - "dependency-bots/adopt.ts"
Cohesion: 0.11
Nodes (46): closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane(), readRepo(), findTrackingIssue() (+38 more)

### Community 1 - "publish-pr.ts"
Cohesion: 0.05
Nodes (99): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), CLOSING_LINK_QUERY, queueCorrectedMetadata() (+91 more)

### Community 2 - "AssignmentKnowledge.tsx"
Cohesion: 0.13
Nodes (21): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText (+13 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (122): OfficeProposal, RetrospectiveRecord, WeeklyRollup, clockOptions, day, Instant, milliseconds, minutes (+114 more)

### Community 4 - "checkedProjectKey"
Cohesion: 0.07
Nodes (66): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+58 more)

### Community 5 - "github/issue-publication.ts"
Cohesion: 0.06
Nodes (47): retryRead(), assertEnrollable(), FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+39 more)

### Community 6 - "intent.ts"
Cohesion: 0.12
Nodes (27): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+19 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (95): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), Origin, prepareSuggestion(), previewResult, PrivatePreview (+87 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.04
Nodes (141): metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), deliveryStopKind(), firstGitHubMailbox(), projectOutbox(), item() (+133 more)

### Community 9 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (46): assessLessonGap(), assessment, sentence, brainMaintenance(), PUBLICATION_EVIDENCE, checkExistingWork(), coverageHead(), read() (+38 more)

### Community 10 - "decide-review.ts"
Cohesion: 0.06
Nodes (98): scratchInstructions(), DECISION_KINDS, needsDecision(), APPROACH_GUARD_REJECTION, assertRecoveredImplementationApproach(), recordJobApproach(), reviewInstructions(), deliveryTask() (+90 more)

### Community 11 - "LessonReviewActions.tsx"
Cohesion: 0.08
Nodes (41): officeDate(), lessonDecisionState(), OutboxLessonDecision(), evidenceText(), field(), jsonString(), opening(), lessonIssueFeedback() (+33 more)

### Community 12 - "recovery-read-scope.ts"
Cohesion: 0.03
Nodes (110): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), boardReadFailure(), add(), addSource() (+102 more)

### Community 13 - "index.ts"
Cohesion: 0.04
Nodes (83): alertScanHealth(), effectiveAutoAdopt(), assertQuestionVisibility(), close(), config, itSpecialist, loadedRevision, offices (+75 more)

### Community 14 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (96): assertDeliveryMayMutate(), admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+88 more)

### Community 15 - "retrospective-subject.ts"
Cohesion: 0.06
Nodes (60): knowledgeActivity(), knowledgeActivityPage(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap() (+52 more)

### Community 16 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 17 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (71): openActions(), knowledgeOutbox(), matchesDeliveryVisit(), vendorReadbackDetail(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft (+63 more)

### Community 18 - ".getEffect"
Cohesion: 0.04
Nodes (155): description(), PendingIntent, Row, unreplayableQuotaWriter(), recheckBasePreflight(), Lane, laneName(), MOVABLE (+147 more)

### Community 19 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 20 - "cx"
Cohesion: 0.05
Nodes (74): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), blank(), goalInput (+66 more)

### Community 21 - "enrollment-gate.ts"
Cohesion: 0.37
Nodes (13): currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff(), sameBinding() (+5 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (76): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+68 more)

### Community 23 - "index.tsx"
Cohesion: 0.05
Nodes (101): recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors, FeatureConversation() (+93 more)

### Community 24 - ".save"
Cohesion: 0.07
Nodes (63): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+55 more)

### Community 25 - "service-plist.ts"
Cohesion: 0.09
Nodes (37): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+29 more)

### Community 26 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (33): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+25 more)

### Community 27 - "selectCurrentChecks"
Cohesion: 0.12
Nodes (30): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+22 more)

### Community 28 - ".save"
Cohesion: 0.09
Nodes (47): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+39 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (61): [cmd,...rawArgs], AppTrialCommandIO, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner() (+53 more)

### Community 30 - "incidents.ts"
Cohesion: 0.07
Nodes (60): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), incidentId(), mailboxFreeze() (+52 more)

### Community 31 - "jira-azure/issue-publication.ts"
Cohesion: 0.12
Nodes (12): JiraFeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode() (+4 more)

### Community 32 - "queue-repairs.ts"
Cohesion: 0.20
Nodes (20): reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry(), transientScannerJobs(), queueSourceRepair() (+12 more)

### Community 33 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (64): canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume() (+56 more)

### Community 34 - "PeoplePanel.tsx"
Cohesion: 0.10
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+32 more)

### Community 35 - "assessDeliveryEligibility"
Cohesion: 0.06
Nodes (89): readBoundResult(), inspect(), assertOriginal(), assertQuotaEffectsSettled(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, requireDeliveryAuthority() (+81 more)

### Community 36 - "setup-stop-cap.ts"
Cohesion: 0.10
Nodes (32): waitingStep(), parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), rerunsInterruptedQA(), officeRefusedQA() (+24 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (68): assessmentSubject(), privateInventory(), artifactStatus(), inspectTechnicalReviews(), backupDependencies(), record(), RecoveryDependency, backupObserver() (+60 more)

### Community 38 - "knowledge.ts"
Cohesion: 0.16
Nodes (23): learningMetrics(), learningSignals(), recordAcceptedKnowledge(), recordCitations(), sameSubject(), knowledgeCitation(), lessonCitation(), observeChecks() (+15 more)

### Community 39 - "local-config.ts"
Cohesion: 0.07
Nodes (55): AlertContext, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), FeaturePlanningBindings, escaped() (+47 more)

### Community 40 - "marker-correction.ts"
Cohesion: 0.07
Nodes (59): CheckoutMismatch, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+51 more)

### Community 41 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (44): acceptedCompletionResolution(), APPROVED_REFUSAL, investigationCandidates(), investigationId(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+36 more)

### Community 42 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (84): candidateWorkspaceEnvironment(), ReviewCompletion, concernsInvestigation(), assignmentSubject(), assignmentLookups, clearUnblockBrief(), key(), saveUnblockBrief() (+76 more)

### Community 43 - "http/commands.ts"
Cohesion: 0.04
Nodes (68): configureNotices(), noticeState(), retryRecipientLookup(), lookupSentNothing(), recoverCTOInput(), bindLegacyRetries(), LEGACY_LIMIT, clearOwnership() (+60 more)

### Community 44 - "stopped-record.ts"
Cohesion: 0.06
Nodes (77): capabilityBlockedReviews(), latestReviews(), WriterEvidence, ActionStores, currentContract(), Finding, finding(), readback (+69 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (60): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+52 more)

### Community 46 - "original-git.ts"
Cohesion: 0.13
Nodes (38): retiredBranchMerged(), classifyMarkedCommits(), fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+30 more)

### Community 47 - "supplemental-assignment.ts"
Cohesion: 0.07
Nodes (79): actionInputs(), ActionInputs, extract(), changedAction(), pins(), artifactInstructions, artifactTransport, assessMajor() (+71 more)

### Community 48 - "cx"
Cohesion: 0.08
Nodes (62): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+54 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.11
Nodes (41): hasSource(), initiativePolicy, suggestions(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches() (+33 more)

### Community 50 - "Ticket"
Cohesion: 0.08
Nodes (36): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+28 more)

### Community 51 - "MapView.tsx"
Cohesion: 0.04
Nodes (84): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+76 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "agents.ts"
Cohesion: 0.05
Nodes (53): followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PrerequisitesSchema, chatDelivery(), outstandingBoardUpdates() (+45 more)

### Community 54 - "ref_node_crypto"
Cohesion: 0.07
Nodes (39): Fetch, NpmPublication, statementSchema, packedConsumerPnpmRepair(), sha256(), invocationSource(), sections, rotationCommand() (+31 more)

### Community 55 - "continue-unsealed-qa.ts"
Cohesion: 0.12
Nodes (25): itChatPrompt(), OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision (+17 more)

### Community 56 - "fresh-instructions.ts"
Cohesion: 0.30
Nodes (9): Execute, readInstructionsAt(), readSuppliedInstructions(), suppliedInstructionsBlock(), suppliedInstructionsCodexArguments(), suppliedInstructionsReference(), prepareMajorSource(), CIInstructions (+1 more)

### Community 57 - "jira-stage.ts"
Cohesion: 0.06
Nodes (51): ctoChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, PICKUP_CHAT, PickupSchema (+43 more)

### Community 58 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (59): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+51 more)

### Community 60 - "indeterminate"
Cohesion: 0.08
Nodes (46): Classification, ClassifyInput, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix() (+38 more)

### Community 61 - "delivery-repairs.ts"
Cohesion: 0.13
Nodes (26): removeAdoptedClone(), namedRepairIds(), adoptedReviewCandidate(), ciCheckout(), finishCISetup(), verifyCIHooks(), prepareCIMetadataRepair(), requestedOnCandidate() (+18 more)

### Community 62 - "bot-redo/reconcile.ts"
Cohesion: 0.08
Nodes (63): PinCourierCommitHeadMismatch, REBASE, rebaseArgs(), rebaseComment(), belongsTo(), matchesRedo(), prefix(), redoBase() (+55 more)

### Community 63 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.16
Nodes (22): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+14 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (66): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+58 more)

### Community 65 - "command"
Cohesion: 0.05
Nodes (87): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+79 more)

### Community 66 - "write-boundary.ts"
Cohesion: 0.04
Nodes (92): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+84 more)

### Community 67 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (22): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+14 more)

### Community 68 - "vendor-handoff.ts"
Cohesion: 0.12
Nodes (24): closingPull(), assignProducedIssue(), completeNativeCheckpoint(), Result, Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate() (+16 more)

### Community 69 - "coordination.ts"
Cohesion: 0.06
Nodes (79): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+71 more)

### Community 70 - "writerSuccessor"
Cohesion: 0.15
Nodes (15): diagnosticProof(), ownedArtifact(), rawHash(), recoverDiscovery(), scopeNote(), GitHubOperations, writerRefused(), writerSuccessor() (+7 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (57): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+49 more)

### Community 72 - "sanitize"
Cohesion: 0.07
Nodes (88): checkEmployeeTarget(), employeeTargetChanged, permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief(), assertCandidateScope() (+80 more)

### Community 73 - "observe-reservations.ts"
Cohesion: 0.07
Nodes (80): currentOutbox(), material(), reservationOutbox(), deliveryRetryDecisions(), failedTargetRun(), failing, passing, PushEvidence (+72 more)

### Community 74 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 75 - "conversations/conversations.ts"
Cohesion: 0.05
Nodes (62): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+54 more)

### Community 76 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 77 - "accept-retrospective.ts"
Cohesion: 0.13
Nodes (23): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+15 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (46): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), vendorReadbackConversationHistory(), gateRegisteredDelivery(), deliverySlot(), closeoutRequestResolved() (+38 more)

### Community 79 - "trial-pr-edit.ts"
Cohesion: 0.06
Nodes (93): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+85 more)

### Community 80 - "vendor-readback-action.ts"
Cohesion: 0.19
Nodes (19): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), ActionState, localVendorReadback(), ORDINARY_VENDOR_WORKER_UNAVAILABLE (+11 more)

### Community 81 - "run.ts"
Cohesion: 0.13
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, effectEvidenceRef(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, workerEvidenceRef(), INVOCATION_SOURCE_REFS (+18 more)

### Community 82 - "it-specialist.ts"
Cohesion: 0.09
Nodes (33): replacedReadback(), providerFailure(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, followUpPicture() (+25 more)

### Community 83 - "verify-covered-alert.ts"
Cohesion: 0.17
Nodes (8): project, [projectId, jobId, ...extra], [id, job, ...extra], project, file, project, root, projectData()

### Community 84 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (57): maintenancePolicies(), captureMaintenanceStep(), reconcileSourceScan(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+49 more)

### Community 85 - "StageResult"
Cohesion: 0.08
Nodes (57): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), activeRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), AttestedCloseoutWait (+49 more)

### Community 86 - "features/workflow.ts"
Cohesion: 0.06
Nodes (64): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+56 more)

### Community 87 - "architecture/audit.ts"
Cohesion: 0.16
Nodes (21): Audit, audit(), browser(), inventory(), sizeLimit, check(), additions(), compare() (+13 more)

### Community 88 - "telemetry.ts"
Cohesion: 0.09
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+19 more)

### Community 89 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (32): nextAttemptAt(), jiraQueueProgress(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure() (+24 more)

### Community 90 - "contracts/write-identity.ts"
Cohesion: 0.22
Nodes (15): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification() (+7 more)

### Community 91 - "covered-alert/observe.ts"
Cohesion: 0.04
Nodes (104): pendingQuotaWriter(), initialBacklog(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), notOwned(), removeCandidate(), cleanupRetiredCheckouts() (+96 more)

### Community 92 - "restart-writer.ts"
Cohesion: 0.09
Nodes (48): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), identity, input, publishedConflict() (+40 more)

### Community 93 - "ref_node_child_process"
Cohesion: 0.12
Nodes (21): writeDetailHtml(), changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git() (+13 more)

### Community 94 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 95 - "installation-token.ts"
Cohesion: 0.12
Nodes (18): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+10 more)

### Community 96 - "offices.ts"
Cohesion: 0.10
Nodes (59): ConversationRetry, commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), automaticIntakeWait(), reserveReplacement(), stageBudget() (+51 more)

### Community 97 - "remove-candidate.ts"
Cohesion: 0.23
Nodes (18): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+10 more)

### Community 98 - "service-health.ts"
Cohesion: 0.07
Nodes (35): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+27 more)

### Community 99 - "Mailbox.tsx"
Cohesion: 0.09
Nodes (42): githubProgressAction(), timeout, label(), newerThan(), observed(), pendingBuildTimings(), providerProgressAction(), Timings (+34 more)

### Community 100 - "prewriter.ts"
Cohesion: 0.25
Nodes (13): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion() (+5 more)

### Community 101 - "scheduler.ts"
Cohesion: 0.06
Nodes (29): helperTelemetry(), observeHelperGroups(), stopHelperGroups(), stopReview(), dispatchExposure(), Clock, OfficeCapacity, PROJECT_LOCAL (+21 more)

### Community 102 - "cms-handoff/selection.ts"
Cohesion: 0.33
Nodes (7): cmsHandoffCommand(), cmsHandoffAction, cmsHandoffSelection(), flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 103 - "control-store.ts"
Cohesion: 0.06
Nodes (39): systemClock, comparableRow(), START_EVENT_KINDS, START_STATE_SHAPES, withoutStartValue(), withoutStartValues(), applyConnectionSettings(), closeConnection() (+31 more)

### Community 104 - "handsOff"
Cohesion: 0.06
Nodes (108): refreshBacklogPromotionOutbox(), assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold, currentCheckoutOwner(), recordCheckoutHold(), checkCompetingCheckout() (+100 more)

### Community 105 - "failed-native-files.ts"
Cohesion: 0.06
Nodes (48): SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts, EditReceipt (+40 more)

### Community 106 - "resolve-recipient.ts"
Cohesion: 0.16
Nodes (14): DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search, searchIds() (+6 more)

### Community 107 - "reconcileGitHubWrite"
Cohesion: 0.07
Nodes (57): ensureTrackingIssue(), issueTarget(), knownDependabotTracker(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+49 more)

### Community 108 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 109 - "run-accounting.ts"
Cohesion: 0.11
Nodes (27): BoundedRead, readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, HELPER_STDOUT_MAX_BYTES (+19 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.15
Nodes (24): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+16 more)

### Community 111 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 112 - "alert-issue.ts"
Cohesion: 0.11
Nodes (35): readBackOrThrow(), alertClosureNotice(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue() (+27 more)

### Community 113 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 114 - "ref_node_fs"
Cohesion: 0.09
Nodes (54): Body, DeploymentFenceState, fenceTokenDigest(), CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin() (+46 more)

### Community 115 - "ref_zod"
Cohesion: 0.07
Nodes (36): file, run, runs, safeComparison(), sha, time, BrainStatusSchema, identity (+28 more)

### Community 116 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 117 - "draft-provenance.ts"
Cohesion: 0.18
Nodes (19): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+11 more)

### Community 118 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 119 - "native-claim-refusals.ts"
Cohesion: 0.26
Nodes (15): harperRequests(), activeClaim, attempt(), attemptIds(), claimActions, claimReference, claimResponse, completedSeparately() (+7 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "assignment-poll-interval.ts"
Cohesion: 0.21
Nodes (11): cleanupDue(), defaultPickupStatus(), listenerHealth(), IDLE_POLL_INTERVAL_MS, idleForPolling(), intakeWritePending(), nextPollDelay(), POLL_INTERVAL_MS (+3 more)

### Community 122 - "detail-html.cjs"
Cohesion: 0.25
Nodes (5): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), createDetailIndex()

### Community 123 - "create-candidate.ts"
Cohesion: 0.30
Nodes (12): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Candidate, invalid() (+4 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 126 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (53): cleanupDeliveryScratch(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+45 more)

### Community 127 - "OfficeProject"
Cohesion: 0.04
Nodes (68): noQuotaHold, ResumeProject, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), checkMail() (+60 more)

### Community 128 - "board-preflight.ts"
Cohesion: 0.04
Nodes (147): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite() (+139 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 131 - "quota-writer-attribution.ts"
Cohesion: 0.16
Nodes (17): codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+9 more)

### Community 132 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 133 - ".emit"
Cohesion: 0.14
Nodes (18): reconcileConversation(), enqueuePublisher(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection (+10 more)

### Community 134 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 135 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (38): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+30 more)

### Community 136 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.09
Nodes (24): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan (+16 more)

### Community 138 - "module-facts.ts"
Cohesion: 0.24
Nodes (10): browser, contractGlobals(), Dependency, dependencyOf(), definitions(), moduleFacts(), visit(), literal() (+2 more)

### Community 139 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 140 - "shared.ts"
Cohesion: 0.03
Nodes (131): ctoInputIdentityMatches(), ctoInputRecovered(), isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), draftStoppedByInvestigation() (+123 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.11
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 142 - "projectPolicy"
Cohesion: 0.06
Nodes (54): publisherReviewEvidence(), ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait() (+46 more)

### Community 143 - "Offices"
Cohesion: 0.12
Nodes (9): QuestionNotifications, connectInitiative(), hasUnsavedOfficeMirror(), recoveryReadProject(), deliveryTeamQueue(), officeDiagnostics(), Offices, markCaptureStart() (+1 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (27): NOT_LANDED_SETTLE_MS, settleNotLanded(), likePrefix(), costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress() (+19 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "judge-resumes.ts"
Cohesion: 0.08
Nodes (32): absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, judgeResumes(), JudgeResumesInput, Open (+24 more)

### Community 147 - "digest"
Cohesion: 0.03
Nodes (274): recoverCompletedQuota(), closeoutReceipt(), accountQuotaWait(), resumeReviewedMerge(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership (+266 more)

### Community 148 - "features.ts"
Cohesion: 0.08
Nodes (41): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+33 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "jira-attempts.ts"
Cohesion: 0.31
Nodes (8): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, TimePublication

### Community 151 - "handoff-admission.ts"
Cohesion: 0.11
Nodes (45): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), handoff() (+37 more)

### Community 152 - "follow-up-tools.ts"
Cohesion: 0.12
Nodes (25): CmsFollowUpContext, cmsFollowUpInstructions(), cardSchema, commentSchema, followUpCommandFormat(), followUpReceipt(), FollowUpReceipt, followUpWrite() (+17 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 154 - "change-scope.ts"
Cohesion: 0.08
Nodes (40): ApproachSchema, heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+32 more)

### Community 155 - "validation-recheck.ts"
Cohesion: 0.08
Nodes (72): majorBranch(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), automationEffectsRefusal(), UnresolvedAutomationWrites (+64 more)

### Community 156 - "poll-timings.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.06
Nodes (60): responseBody(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody() (+52 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 160 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "process.ts"
Cohesion: 0.07
Nodes (44): Execute, installDependencies(), major(), Check, harnessChecks(), harnessValidate(), harnessValidationEligible(), scriptExit() (+36 more)

### Community 163 - "workflow-log/capture.ts"
Cohesion: 0.09
Nodes (36): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+28 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+7 more)

### Community 165 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 166 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 167 - "action-maintenance.ts"
Cohesion: 0.53
Nodes (4): ActionFact, harperReviewed(), maintenanceAction(), nativeReadbackOwner()

### Community 168 - "deploy.ts"
Cohesion: 0.06
Nodes (72): StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option(), realMachine() (+64 more)

### Community 169 - "merge-reads.cjs"
Cohesion: 0.50
Nodes (3): { execFileSync }, mergeGh(), repositoryRead()

### Community 171 - "session-scope.ts"
Cohesion: 0.17
Nodes (18): Bound, claudeScopeParser(), claudeSessionScope(), recordLink(), scopeMatches(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage() (+10 more)

### Community 172 - "MaintenanceRun"
Cohesion: 0.07
Nodes (60): ProducedIssue, originalFollowUp(), check(), requireEvidence(), stoppedFollowUpWithoutReport(), readFollowUpOperations(), checkHistoricalFollowUp(), eligible() (+52 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget(), LaunchContext (+8 more)

### Community 175 - "qa-diagnostics.ts"
Cohesion: 0.10
Nodes (31): HarnessControl, withHarnessWork(), Candidate, ancestry, deferred, nodeCases(), observedCases(), pass (+23 more)

### Community 176 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 177 - "github.ts"
Cohesion: 0.07
Nodes (38): rememberProviderRecoverySuccess(), withGitHubOperation(), GitHubMonitor, Field, issueBoardValue(), Option, Project, ISSUE_PAGE (+30 more)

### Community 180 - "daily-cto.ts"
Cohesion: 0.05
Nodes (60): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts (+52 more)

### Community 181 - "github-delivery.ts"
Cohesion: 0.02
Nodes (229): currentBoundWorker(), readBoundRecovery(), verifySuccessorRun(), verifySuccessorTag(), verifyNpmPublication(), verifyEvidence(), findingsBlock(), OPEN_FINDINGS_STOP (+221 more)

### Community 183 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 184 - "scan.ts"
Cohesion: 0.05
Nodes (89): checkProvenance(), carry(), Source, Checks, ChecksForHead, labels, Observation, observations() (+81 more)

### Community 186 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 187 - "observed.ts"
Cohesion: 0.05
Nodes (90): DeclaredReviewInput, WriterHandoff, writerHandoffSchema, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson() (+82 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "workflow-audit/audit.ts"
Cohesion: 0.07
Nodes (49): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+41 more)

### Community 190 - "codex-rollout.ts"
Cohesion: 0.29
Nodes (9): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+1 more)

### Community 192 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 193 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 199 - "verify-incident.ts"
Cohesion: 0.14
Nodes (19): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Progress (+11 more)

### Community 201 - "work.ts"
Cohesion: 0.07
Nodes (41): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+33 more)

### Community 202 - "delivery-scratch.ts"
Cohesion: 0.27
Nodes (13): cleanOne(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry, detachedPath() (+5 more)

### Community 204 - "time-scope.ts"
Cohesion: 0.12
Nodes (32): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+24 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 207 - "HistoryRefusal"
Cohesion: 0.07
Nodes (55): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+47 more)

### Community 210 - "verified-ci-retry.ts"
Cohesion: 0.09
Nodes (30): assertQualitySourceBound(), Binding, entry, inventory, qualityBytes(), qualityScriptEvidence(), Read, sha (+22 more)

### Community 211 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (98): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison() (+90 more)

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

### Community 243 - "ref_node_url"
Cohesion: 0.10
Nodes (17): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), full(), pathsFromDiff(), selectPaths() (+9 more)

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `dependency-bots/adopt.ts`, `publish-pr.ts`, `checkedProjectKey`, `github/issue-publication.ts`, `intent.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `weekly-rollup.ts`, `decide-review.ts`, `index.ts`, `assertDeliveryMayMutate`, `retrospective-subject.ts`, `promotion-pr.ts`, `OfficeSnapshot`, `.getEffect`, `enrollment-gate.ts`, `incidents/routes.ts`, `.save`, `ticket-evidence.ts`, `.save`, `jira-azure/issue-publication.ts`, `queue-repairs.ts`, `resume-arrivals.ts`, `assessDeliveryEligibility`, `setup-stop-cap.ts`, `ref_node_sqlite`, `knowledge.ts`, `marker-correction.ts`, `blocker-followups.ts`, `worker-runtime.ts`, `http/commands.ts`, `stopped-record.ts`, `scheduled-captures.ts`, `original-git.ts`, `supplemental-assignment.ts`, `admit-improvement.ts`, `Ticket`, `agents.ts`, `ref_node_crypto`, `continue-unsealed-qa.ts`, `fresh-instructions.ts`, `jira-stage.ts`, `cms-handoff/capture.ts`, `indeterminate`, `delivery-repairs.ts`, `bot-redo/reconcile.ts`, `readiness/failed-check-diagnosis.ts`, `ticket-stage-runner.ts`, `command`, `write-boundary.ts`, `vendor-handoff.ts`, `coordination.ts`, `writerSuccessor`, `delivery-retry.ts`, `sanitize`, `observe-reservations.ts`, `owner-merged-stopped.ts`, `conversations/conversations.ts`, `accept-retrospective.ts`, `scheduled-work.ts`, `trial-pr-edit.ts`, `run.ts`, `it-specialist.ts`, `maintenance/maintenance.ts`, `StageResult`, `features/workflow.ts`, `read-only-stop.ts`, `contracts/write-identity.ts`, `covered-alert/observe.ts`, `restart-writer.ts`, `offices.ts`, `remove-candidate.ts`, `service-health.ts`, `Mailbox.tsx`, `prewriter.ts`, `scheduler.ts`, `control-store.ts`, `handsOff`, `failed-native-files.ts`, `reconcileGitHubWrite`, `resume-after-sign-in.ts`, `run-accounting.ts`, `alert-issue.ts`, `ref_zod`, `draft-provenance.ts`, `native-claim-refusals.ts`, `assignment-poll-interval.ts`, `create-candidate.ts`, `SessionBridge`, `observe-github-merges.ts`, `assignment-poll.ts`, `OfficeProject`, `board-preflight.ts`, `quota-writer-attribution.ts`, `.emit`, `session-bridge.ts`, `projectPolicy`, `Offices`, `cost-ledger.ts`, `judge-resumes.ts`, `digest`, `jira-attempts.ts`, `handoff-admission.ts`, `validation-recheck.ts`, `poll-timings.ts`, `pr-observation-graphql.ts`, `workflow-log/capture.ts`, `continue-access-only-plan.ts`, `deploy.ts`, `MaintenanceRun`, `source-review-boundary.ts`, `qa-diagnostics.ts`, `it-request.ts`, `github.ts`, `daily-cto.ts`, `github-delivery.ts`, `observed.ts`, `work.ts`, `delivery-scratch.ts`, `time-scope.ts`, `HistoryRefusal`, `accessibility-sources.ts`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `dependency-bots/adopt.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10949788263762855 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `board-preflight.ts`, `dependency-bots/adopt.ts`, `publish-pr.ts`, `quota-writer-attribution.ts`, `.emit`, `intent.ts`, `resume-arrivals.ts`, `release-marker-policy.ts`, `decide-review.ts`, `wiki-check.ts`, `shared.ts`, `assertDeliveryMayMutate`, `projectPolicy`, `.getEffect`, `follow-up-tools.ts`, `validation-recheck.ts`, `selectCurrentChecks`, `queue-repairs.ts`, `resume-arrivals.ts`, `process.ts`, `assessDeliveryEligibility`, `ref_node_sqlite`, `knowledge.ts`, `marker-correction.ts`, `worker-runtime.ts`, `http/commands.ts`, `MaintenanceRun`, `supplemental-assignment.ts`, `github-delivery.ts`, `ref_node_crypto`, `continue-unsealed-qa.ts`, `observed.ts`, `workflow-audit/audit.ts`, `readiness/failed-check-diagnosis.ts`, `sanitize`, `conversations/conversations.ts`, `scheduled-work.ts`, `trial-pr-edit.ts`, `vendor-readback-action.ts`, `accessibility-sources.ts`, `maintenance/maintenance.ts`, `StageResult`, `covered-alert/observe.ts`, `restart-writer.ts`, `Mailbox.tsx`, `failed-native-files.ts`, `reconcileGitHubWrite`, `draft-provenance.ts`, `native-claim-refusals.ts`, `create-candidate.ts`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `publish-pr.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.050368703912010995 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `board-preflight.ts`, `dependency-bots/adopt.ts`, `publish-pr.ts`, `officeTime`, `checkedProjectKey`, `run-retrospective.ts`, `resume-arrivals.ts`, `decide-review.ts`, `recovery-read-scope.ts`, `assertDeliveryMayMutate`, `retrospective-subject.ts`, `.getEffect`, `digest`, `enrollment-gate.ts`, `validation-recheck.ts`, `queue-repairs.ts`, `resume-arrivals.ts`, `process.ts`, `assessDeliveryEligibility`, `workflow-log/capture.ts`, `marker-correction.ts`, `http/commands.ts`, `stopped-record.ts`, `original-git.ts`, `qa-diagnostics.ts`, `supplemental-assignment.ts`, `daily-cto.ts`, `github-delivery.ts`, `ref_node_crypto`, `fresh-instructions.ts`, `scan.ts`, `observed.ts`, `delivery-repairs.ts`, `bot-redo/reconcile.ts`, `readiness/failed-check-diagnosis.ts`, `ticket-stage-runner.ts`, `coordination.ts`, `delivery-retry.ts`, `sanitize`, `observe-reservations.ts`, `delivery-scratch.ts`, `owner-merged-stopped.ts`, `scheduled-work.ts`, `trial-pr-edit.ts`, `verified-ci-retry.ts`, `it-specialist.ts`, `StageResult`, `covered-alert/observe.ts`, `restart-writer.ts`, `remove-candidate.ts`, `prewriter.ts`, `scheduler.ts`, `handsOff`, `reconcileGitHubWrite`, `alert-issue.ts`, `ref_node_fs`, `ref_zod`, `draft-provenance.ts`, `assignment-poll-interval.ts`, `create-candidate.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `AssignmentKnowledge.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13368983957219252 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05326086956521739 - nodes in this community are weakly interconnected._