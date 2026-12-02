# Graph Report - the-office  (2026-12-02)

## Corpus Check
- 1781 files · ~840,013 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 10591 nodes · 46048 edges · 215 communities (206 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1361 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1d50b063`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TicketJob
- it-specialist.ts
- Library.tsx
- coordination-pump.ts
- source-review-evidence.ts
- index.tsx
- artifact
- cx
- setup-stop-cap.ts
- triage.ts
- recovery/stopped-base-update.ts
- launch.mjs
- assertDeliveryMayMutate
- incidents/routes.ts
- github-readiness.ts
- seeded-office-lessons.ts
- publish-pr.ts
- sanitize
- resume-arrivals.ts
- pre-tool-vendor-readback.ts
- defaultPickupStatus
- interrupted-work-recovery.ts
- superseded-wiki-pr.ts
- ticket-stage-runner.ts
- run-directories.ts
- LessonsPanel.tsx
- cec.ts
- codex-handoff.ts
- deliveryInputSha256
- shared.ts
- pass.ts
- IncidentLedger
- service-health.ts
- OfficeScene.tsx
- github-delivery.ts
- overseer-launch.mjs
- owner-merged-stopped.ts
- credential-spans.ts
- OfficeScene.tsx
- incidents.ts
- OfficeSnapshot
- process.ts
- unsent-draft/facts.ts
- deploy-command.ts
- marker-correction.ts
- project-graphql.ts
- agents.ts
- metadata-park-words.ts
- restart-writer.ts
- holdReason
- state-parts.ts
- scheduled-captures.ts
- investigations/ledger.ts
- daily-cto.ts
- sandbox-qualification.ts
- publish-pr.ts
- original-git.ts
- delivery-retry.ts
- indeterminate
- local-config.ts
- Refused
- deploy-plan.ts
- launcher-run.ts
- run-retrospective.ts
- useOfficePreferences.ts
- DrawerTopic.tsx
- currentOutbox
- .save
- provider-evidence.ts
- stopped-record.ts
- retire-backlogged.ts
- record-trigger.ts
- sign-in-unpark.ts
- change-scope.ts
- contracts/stale-state.ts
- push-credentials.ts
- assignment-poll.ts
- release-marker-policy.ts
- original-evidence.ts
- stage-prompts.ts
- trial-comment.ts
- launch-controller.ts
- demand-facts.ts
- PeoplePanel.tsx
- TelemetryPanel.tsx
- builder_init.py
- scheduled-work.ts
- jira-time.ts
- reader_init.py
- guest-identity.ts
- MapView.tsx
- cpio-newc.ts
- cases.ts
- owned-artifact.ts
- builder-recipe.ts
- carried-checks.ts
- candidate-child-context.ts
- connectWith
- Ticket
- build-image.ts
- .emit
- audit.ts
- restoreInPlace
- call-ledger.ts
- backup-stores.ts
- apk-package.ts
- deploy.ts
- reader-layout.ts
- transport.ts
- time-scope.ts
- MaintenanceRun
- pr-observation-graphql.ts
- spawn-command.ts
- audit-plan-candidates.cjs
- write-boundary.ts
- release-verification.mjs
- archive-plan.cjs
- store.ts
- provider-observation.ts
- cost-ledger.ts
- superseded-base/assess.ts
- github.ts
- LaunchDescription.swift
- observe-github-merges.ts
- Store
- session-bridge.ts
- audit-plan-candidates.cjs
- common.cjs
- Offices
- knowledge.ts
- CommandRegistry
- useLiveTiming.ts
- QuestionStepper.tsx
- harness-baseline.ts
- session-context-file.ts
- installation-token.ts
- entry.ts
- launch.mjs
- extraction.ts
- build-guest-launcher.mjs
- Goals.tsx
- plans.cjs
- viewer.js
- MachineRun
- refresh-issue-state.cjs
- routing.cjs
- work.ts
- poll-timings.ts
- build-guest-launcher.mjs
- bounded-session-refresh.ts
- pre-tool-command-inventory.py
- recorded-gh-command.ts
- identity-runtime.ts
- office-qa-handoff.ts
- retest-dispositions.ts
- controller-runtime.ts
- ref_node_path
- jira-attempts.ts
- admit-improvement.ts
- provider-files.ts
- packed-consumer-pnpm.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- reader_result.py
- maintenance/maintenance.ts
- source_document.py
- call-scope.ts
- reader_result.py
- ref_node_url
- reconcile-merges.cjs
- resume-control.ts
- inventoryFault
- hashlib
- pr-observation-shape.ts
- accessibility-sources.ts
- runner-report.ts
- check.cjs
- unsent-time.ts
- source-scan-archive.ts
- Foundation
- kernel_image.py
- .getEffect
- cec/issue-publication.ts
- packet-image.ts
- Foundation
- cpio_newc
- stage-result-schema.ts
- image-scan.ts
- common.cjs
- cpio_newc
- outbox.ts
- MachineConfiguration.swift
- claude-session-inventory.ts
- lesson-selection.ts
- it-report.ts
- extract-worker.mjs
- copy.ts
- validate_wiki_pr_body.cjs
- telemetry/report.ts
- record-push.ts
- DeviceSlice
- routing.js
- slack-supersession.ts
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- activeEffectId
- deployment-fence.ts
- ITFollowUps.tsx
- judge-resumes.ts
- session-snapshot-cleanup.ts
- unsent-draft/resume.ts
- reuse-quality.mjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 655 edges
2. `TicketJob` - 408 edges
3. `digest()` - 325 edges
4. `GitHubDelivery` - 213 edges
5. `holdReason()` - 183 edges
6. `command()` - 182 edges
7. `currentAssignment()` - 181 edges
8. `artifact()` - 144 edges
9. `workKey()` - 141 edges
10. `StageResult` - 137 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/cec/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/cec/unrecorded-result.ts → src/shared.ts
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts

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

## Communities (215 total, 9 thin omitted)

### Community 0 - "TicketJob"
Cohesion: 0.04
Nodes (103): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+95 more)

### Community 1 - "it-specialist.ts"
Cohesion: 0.19
Nodes (15): replacedReadback(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist, ownAzureCheck() (+7 more)

### Community 2 - "Library.tsx"
Cohesion: 0.08
Nodes (39): KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge() (+31 more)

### Community 3 - "coordination-pump.ts"
Cohesion: 0.07
Nodes (66): ATTEMPT_DELAYS_MS, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), closure(), comment(), landedFix() (+58 more)

### Community 4 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (55): assertActionableFinding(), IssueEvidence, issueLines(), matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue, captureRecipient() (+47 more)

### Community 5 - "index.tsx"
Cohesion: 0.06
Nodes (84): FeatureRound, recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors (+76 more)

### Community 6 - "artifact"
Cohesion: 0.03
Nodes (205): ownershipReadHistory(), PrerequisitesSchema, closeoutReceipt(), checkAdoption(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership (+197 more)

### Community 7 - "cx"
Cohesion: 0.07
Nodes (112): Conversation(), send(), ConversationDraft, SendMessage, groups, Outbox(), ctoInputFailure(), OutboxCTOInput() (+104 more)

### Community 8 - "setup-stop-cap.ts"
Cohesion: 0.11
Nodes (27): rerunsInterruptedQA(), officeRefusedQA(), QA_STAGES, REFUSED_RECEIPT, Run, SAVE_REFUSALS, confirmSetupStopCap(), consecutiveSetupStops() (+19 more)

### Community 9 - "triage.ts"
Cohesion: 0.03
Nodes (105): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+97 more)

### Community 10 - "recovery/stopped-base-update.ts"
Cohesion: 0.08
Nodes (45): closeoutRequestResolved(), savedAdmissionUnresolved(), metadataRequestResolved(), completedConflictDraftUnresolved(), preparationRequestResolved(), publishedDraftConflictUnresolved(), scopeRepairRequestResolved(), assertStoppedBaseAudit() (+37 more)

### Community 11 - "launch.mjs"
Cohesion: 0.16
Nodes (28): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+20 more)

### Community 12 - "assertDeliveryMayMutate"
Cohesion: 0.10
Nodes (61): ProjectCard, assertMayMutate(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE (+53 more)

### Community 13 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (68): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, inHistoryOf(), dismiss(), DISMISSAL_CITATIONS (+60 more)

### Community 14 - "github-readiness.ts"
Cohesion: 0.07
Nodes (65): observe(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy() (+57 more)

### Community 15 - "seeded-office-lessons.ts"
Cohesion: 0.13
Nodes (15): curateLesson(), Curation, CurationAction, mergeEvidence(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons() (+7 more)

### Community 16 - "publish-pr.ts"
Cohesion: 0.08
Nodes (70): runHarnessStage(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision() (+62 more)

### Community 17 - "sanitize"
Cohesion: 0.03
Nodes (108): project, [projectId, jobId, ...extra], [id, job, ...extra], project, implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), UnrecordedResult (+100 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.08
Nodes (85): notOwned(), coveredAuthority(), compatible(), dependencyEligibility(), DependencyStores, issueKey(), PrerequisiteSchema, validatePrerequisites() (+77 more)

### Community 19 - "pre-tool-vendor-readback.ts"
Cohesion: 0.09
Nodes (43): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+35 more)

### Community 20 - "defaultPickupStatus"
Cohesion: 0.20
Nodes (16): defaultPickupStatus(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), latestProposalGroup(), Step, normalized(), text (+8 more)

### Community 21 - "interrupted-work-recovery.ts"
Cohesion: 0.13
Nodes (16): MergeNotifications, SlackMessages, SlackRequestSchema, interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeAuthorized() (+8 more)

### Community 22 - "superseded-wiki-pr.ts"
Cohesion: 0.05
Nodes (121): accountedWrite(), publishedHead(), sha(), abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError (+113 more)

### Community 23 - "ticket-stage-runner.ts"
Cohesion: 0.11
Nodes (41): attemptKnowledge(), endChangeScope(), scopeOutgrown(), confirmsMovedHead(), Moved, movedHeadUnconfirmed(), recordConfirmedHead(), routeConfirmedHead() (+33 more)

### Community 24 - "run-directories.ts"
Cohesion: 0.08
Nodes (55): bootPart(), commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION (+47 more)

### Community 25 - "LessonsPanel.tsx"
Cohesion: 0.06
Nodes (52): knowledgeOutbox(), OfficeProposal, RetrospectiveRecord, WeeklyRollup, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS (+44 more)

### Community 26 - "cec.ts"
Cohesion: 0.11
Nodes (27): movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, waitText(), capacityInterruptedRun() (+19 more)

### Community 27 - "codex-handoff.ts"
Cohesion: 0.04
Nodes (103): LedgerOptions, AttributedFailure, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText(), codexCanDispatch() (+95 more)

### Community 28 - "deliveryInputSha256"
Cohesion: 0.07
Nodes (74): admitTechnicalReviewPark(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, DISCOVERY_GUIDANCE, compactSteps(), byteDigest(), pathWithin() (+66 more)

### Community 29 - "shared.ts"
Cohesion: 0.06
Nodes (73): Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+65 more)

### Community 30 - "pass.ts"
Cohesion: 0.04
Nodes (128): FailureEvent, failureLine(), BILLING_MODE, guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus() (+120 more)

### Community 31 - "IncidentLedger"
Cohesion: 0.06
Nodes (70): sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+62 more)

### Community 32 - "service-health.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+14 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.10
Nodes (60): candidateBranchMoved(), continueImplementation(), dispatchNightly(), drainDelivery(), requestDelivery(), startPilot(), OfficeQAHandoffInput, eligibility() (+52 more)

### Community 34 - "github-delivery.ts"
Cohesion: 0.05
Nodes (92): containedFile(), basePreflightBlock(), basePreflightIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+84 more)

### Community 35 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 36 - "owner-merged-stopped.ts"
Cohesion: 0.16
Nodes (19): mergedByOwner(), harnessMergeAttempted(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet(), settle() (+11 more)

### Community 37 - "credential-spans.ts"
Cohesion: 0.05
Nodes (74): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+66 more)

### Community 38 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (64): itAgent(), itDiagnostics(), followUpStatus(), outstandingFollowUps(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark (+56 more)

### Community 39 - "incidents.ts"
Cohesion: 0.06
Nodes (80): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, storedReason(), incidentId(), brokenReply() (+72 more)

### Community 40 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (90): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+82 more)

### Community 41 - "process.ts"
Cohesion: 0.05
Nodes (133): approveFeature(), commandFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion() (+125 more)

### Community 42 - "unsent-draft/facts.ts"
Cohesion: 0.11
Nodes (37): deliveryAdmission(), adoptedQuotaWriter(), incompleteDeliveryWriters(), remoteRefs(), localGitRunner(), originalGit(), observeOriginalWriter(), integratePublishedTarget() (+29 more)

### Community 43 - "deploy-command.ts"
Cohesion: 0.13
Nodes (27): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerOf(), deployCommand() (+19 more)

### Community 44 - "marker-correction.ts"
Cohesion: 0.07
Nodes (60): readQuotaCandidate(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+52 more)

### Community 45 - "project-graphql.ts"
Cohesion: 0.08
Nodes (63): recheckBasePreflight(), Lane, MOVABLE, moveLane(), resolveLane(), cardStatus(), cardStatusFrom(), Execute (+55 more)

### Community 46 - "agents.ts"
Cohesion: 0.02
Nodes (146): implementationWorkerContext(), cecIntakePrompt(), cecReadbackPrompt(), cecReconcilePrompt(), cecTransitionPrompt(), plainResume(), readbackDispatchGuidance(), RefusedQAResult (+138 more)

### Community 47 - "metadata-park-words.ts"
Cohesion: 0.16
Nodes (18): devUpdate(), HEADLINE, OUTCOME, qaComment(), remote(), STAGE, JiraCommentIntent, plainWords() (+10 more)

### Community 48 - "restart-writer.ts"
Cohesion: 0.11
Nodes (38): nextAttemptAt(), quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+30 more)

### Community 49 - "holdReason"
Cohesion: 0.05
Nodes (92): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), assessDeliveryAuthority(), assessDeliveryEligibility() (+84 more)

### Community 50 - "state-parts.ts"
Cohesion: 0.09
Nodes (28): privateInventory(), readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts() (+20 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (61): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+53 more)

### Community 52 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (37): projectSlackDeliveries(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest(), overseerReplacementRequest(), replacementContext(), slackFingerprint() (+29 more)

### Community 53 - "daily-cto.ts"
Cohesion: 0.05
Nodes (50): timestamp, leadershipContext(), collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO (+42 more)

### Community 54 - "sandbox-qualification.ts"
Cohesion: 0.03
Nodes (116): CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), approvedOuterBackend() (+108 more)

### Community 55 - "publish-pr.ts"
Cohesion: 0.08
Nodes (34): appendPage(), publicationClosingQuery, publishedClosingIssues(), validCardRead(), hasForwardReceipt(), createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict (+26 more)

### Community 56 - "original-git.ts"
Cohesion: 0.16
Nodes (27): Classification, Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), hasCommit() (+19 more)

### Community 57 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (61): DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+53 more)

### Community 58 - "indeterminate"
Cohesion: 0.09
Nodes (45): ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix() (+37 more)

### Community 59 - "local-config.ts"
Cohesion: 0.04
Nodes (78): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), AlertContext (+70 more)

### Community 60 - "Refused"
Cohesion: 0.09
Nodes (59): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+51 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (46): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+38 more)

### Community 62 - "launcher-run.ts"
Cohesion: 0.04
Nodes (69): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+61 more)

### Community 63 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (49): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+41 more)

### Community 64 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 65 - "DrawerTopic.tsx"
Cohesion: 0.17
Nodes (24): createConversationDrafts(), BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), breadcrumb(), DrawerEntry, drawerPageState() (+16 more)

### Community 66 - "currentOutbox"
Cohesion: 0.18
Nodes (24): currentOutbox(), writerOutbox(), command, endCacheInvestigation(), check(), previous(), currentCacheDisposition(), approvedDecision() (+16 more)

### Community 67 - ".save"
Cohesion: 0.07
Nodes (79): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+71 more)

### Community 68 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (23): checkoutObservation(), contents, inspectedGraphifyCheckout(), within(), workflow, attemptJobs(), graphifyPath, id (+15 more)

### Community 69 - "stopped-record.ts"
Cohesion: 0.06
Nodes (79): boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), incidentNotices(), NOTICE_KINDS, STATUS (+71 more)

### Community 70 - "retire-backlogged.ts"
Cohesion: 0.17
Nodes (16): initialBacklog(), initialManualStart(), recordCandidateCleanup(), pendingCoveredBinding(), protectedAlertOriginal(), recognized, needsReconciliation(), retireBacklogged() (+8 more)

### Community 71 - "record-trigger.ts"
Cohesion: 0.11
Nodes (37): bindLegacyRetries(), LEGACY_LIMIT, baselined(), LEARNING_BASELINES, maintainLearning(), clip(), maintenanceBlockedId(), MaintenanceCandidate (+29 more)

### Community 72 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (22): parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), isSetupStop(), MAX_SIGN_IN_UNPARKS (+14 more)

### Community 73 - "change-scope.ts"
Cohesion: 0.22
Nodes (14): carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped, owedUnderScope(), scopeBase() (+6 more)

### Community 74 - "contracts/stale-state.ts"
Cohesion: 0.05
Nodes (37): ConversationRetry, matchingRetry(), reconcileConversation(), conversationMapping, messageDigest(), owed(), STOPPED, historyMapping (+29 more)

### Community 75 - "push-credentials.ts"
Cohesion: 0.18
Nodes (15): KeychainKeySource, Execute, keychainKeySource(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute (+7 more)

### Community 76 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (105): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), quotaLinkedPR(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+97 more)

### Community 77 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 78 - "original-evidence.ts"
Cohesion: 0.21
Nodes (14): verifyRetainedWorker(), workerFileDigest(), RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers() (+6 more)

### Community 79 - "stage-prompts.ts"
Cohesion: 0.24
Nodes (11): stagePrompt(), StagePromptInput, METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), officeQAGuidance(), officeValidation(), BROWSER_QA_LIMIT_MS, qaTimeLimit() (+3 more)

### Community 80 - "trial-comment.ts"
Cohesion: 0.07
Nodes (65): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+57 more)

### Community 81 - "launch-controller.ts"
Cohesion: 0.09
Nodes (41): CONTROLLER_RUNTIME, ControllerStartCheck, controllerStartFailure(), START_CHECK_TIMEOUT_MS, deploy(), exclusively(), unfinishedDeployments(), Commit (+33 more)

### Community 82 - "demand-facts.ts"
Cohesion: 0.14
Nodes (19): read(), clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), clip() (+11 more)

### Community 83 - "PeoplePanel.tsx"
Cohesion: 0.10
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+32 more)

### Community 84 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 85 - "builder_init.py"
Cohesion: 0.10
Nodes (18): build_squashfs(), concatenated_reader(), _covers(), derive_material(), file_sha256(), main(), _pem(), record_failure() (+10 more)

### Community 86 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (39): freshOwnershipRead(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership(), waitingForCard() (+31 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.12
Nodes (33): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+25 more)

### Community 88 - "reader_init.py"
Cohesion: 0.08
Nodes (17): main(), _octal(), packet_header(), packet_members(), provider_from_cmdline(), publish(), reader_command(), reader_environment() (+9 more)

### Community 89 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 90 - "MapView.tsx"
Cohesion: 0.05
Nodes (67): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+59 more)

### Community 91 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 92 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 93 - "owned-artifact.ts"
Cohesion: 0.04
Nodes (85): InvocationResult, claudeOutcome(), codexOutcome(), events(), LAST_MESSAGE_MAX_BYTES, parseLine(), ReaderOutcome, ROLLOUT_FILES_MAX (+77 more)

### Community 94 - "builder-recipe.ts"
Cohesion: 0.09
Nodes (34): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+26 more)

### Community 95 - "carried-checks.ts"
Cohesion: 0.20
Nodes (15): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), qaCriteria() (+7 more)

### Community 96 - "candidate-child-context.ts"
Cohesion: 0.38
Nodes (8): adoptCandidate(), reported, Scope, advisoryPM(), assertCandidateChildContextCurrent(), readCandidateChildContext(), related, requireThat()

### Community 97 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 98 - "Ticket"
Cohesion: 0.04
Nodes (87): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), CommentPage, commentReadback(), JiraOperations (+79 more)

### Community 99 - "build-image.ts"
Cohesion: 0.08
Nodes (39): FLAGS, REPOSITORY, BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure(), buildGuestImage() (+31 more)

### Community 100 - ".emit"
Cohesion: 0.03
Nodes (101): assertOwnership(), decideImplementation(), ImplementationDecision, OwnershipRead, interruptedImplementation(), Document, document(), isAccessOnlyPlan() (+93 more)

### Community 101 - "audit.ts"
Cohesion: 0.15
Nodes (22): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+14 more)

### Community 102 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 103 - "call-ledger.ts"
Cohesion: 0.25
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+1 more)

### Community 104 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 105 - "apk-package.ts"
Cohesion: 0.10
Nodes (33): RFC-1952, APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex() (+25 more)

### Community 106 - "deploy.ts"
Cohesion: 0.11
Nodes (42): ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, DeployFacts (+34 more)

### Community 107 - "reader-layout.ts"
Cohesion: 0.12
Nodes (35): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors() (+27 more)

### Community 108 - "transport.ts"
Cohesion: 0.39
Nodes (6): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, readWorkflowBinary(), supportedGh

### Community 109 - "time-scope.ts"
Cohesion: 0.14
Nodes (29): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+21 more)

### Community 110 - "MaintenanceRun"
Cohesion: 0.09
Nodes (40): CheckpointEligibility, maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject, SubjectStepResult (+32 more)

### Community 111 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 112 - "spawn-command.ts"
Cohesion: 0.13
Nodes (24): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+16 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 114 - "write-boundary.ts"
Cohesion: 0.06
Nodes (71): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+63 more)

### Community 115 - "release-verification.mjs"
Cohesion: 0.20
Nodes (26): RFC-9562, boundedString(), exactKeys(), isCount(), isDigest(), isIso(), isRfcUuid(), isSha() (+18 more)

### Community 116 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 117 - "store.ts"
Cohesion: 0.04
Nodes (63): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, NOTIFY_HELPER, OFFICE_FIX_PROMPT (+55 more)

### Community 118 - "provider-observation.ts"
Cohesion: 0.14
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (28): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+20 more)

### Community 120 - "superseded-base/assess.ts"
Cohesion: 0.08
Nodes (44): namedRepairIds(), Execute, isSha(), publishedStep(), historicalIdentity(), input, inspectSupersededBase(), local() (+36 more)

### Community 121 - "github.ts"
Cohesion: 0.15
Nodes (18): withGitHubOperation(), GitHubMonitor, closingDirectives(), restPR(), Api, terminalPRs(), backgroundHold(), GRAPHQL_WORK (+10 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 123 - "observe-github-merges.ts"
Cohesion: 0.09
Nodes (31): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+23 more)

### Community 124 - "Store"
Cohesion: 0.03
Nodes (44): applyIntakeObservation(), checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), interruptedRemoval(), maintenanceCandidate() (+36 more)

### Community 125 - "session-bridge.ts"
Cohesion: 0.10
Nodes (29): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+21 more)

### Community 126 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 127 - "common.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 128 - "Offices"
Cohesion: 0.09
Nodes (7): QuestionNotifications, queueLessonIssueCheck(), queueImprovements(), InFlightOperations, deliveryTeamQueue(), Offices, markCaptureStart()

### Community 129 - "knowledge.ts"
Cohesion: 0.07
Nodes (41): deliveryMetrics(), median(), expireLearningPackets(), packetReferences(), learningMetrics(), LessonBrainAudit, LessonBrainOverlap, BRAIN_SCOPE (+33 more)

### Community 131 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 132 - "QuestionStepper.tsx"
Cohesion: 0.13
Nodes (28): FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, FeatureRoundAuthor, OutboxQuestionRound(), send(), draftKey() (+20 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.20
Nodes (15): Bound, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline (+7 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 135 - "installation-token.ts"
Cohesion: 0.15
Nodes (16): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, HttpsTransport, InstallationToken, InstallationTokens (+8 more)

### Community 136 - "entry.ts"
Cohesion: 0.08
Nodes (30): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+22 more)

### Community 137 - "launch.mjs"
Cohesion: 0.14
Nodes (39): LOOPBACK, officeOrigin(), passDeadline(), dispatch(), reportedOutcome(), stopOrWait(), bounded(), isObject() (+31 more)

### Community 138 - "extraction.ts"
Cohesion: 0.40
Nodes (4): createExtractor(), extractDocument, Extraction, Extractor

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+11 more)

### Community 140 - "Goals.tsx"
Cohesion: 0.15
Nodes (19): CTOReview(), goalState, DailyCTO(), reportDate(), reviewStatus, goalKey(), GoalList(), card() (+11 more)

### Community 141 - "plans.cjs"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 142 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 143 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 145 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 146 - "work.ts"
Cohesion: 0.10
Nodes (27): dependencyCompletionKey(), effectiveCause(), REPLACED, legacy, reconcileContinuations(), BLOCKED_CAUSES, blockedCauses(), NONE (+19 more)

### Community 147 - "poll-timings.ts"
Cohesion: 0.15
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 148 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 149 - "bounded-session-refresh.ts"
Cohesion: 0.50
Nodes (4): refreshUntilComplete(), refreshWithin(), SESSION_COMPLETE_WAIT, SESSION_READ_WAIT

### Community 150 - "pre-tool-command-inventory.py"
Cohesion: 0.22
Nodes (10): direct_commands(), inspect(), literal_shape(), parse_heredoc(), Refusal, require(), returned_comments(), Scope (+2 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.10
Nodes (14): DataPack, newc_index(), part_from_cmdline(), run(), list_disks(), prepare(), read_device(), resolve_disks() (+6 more)

### Community 152 - "identity-runtime.ts"
Cohesion: 0.07
Nodes (24): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential() (+16 more)

### Community 153 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 154 - "retest-dispositions.ts"
Cohesion: 0.67
Nodes (3): Carried, findingsOwedToRetest(), missingRetestDispositions()

### Community 155 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (15): [cmd,...rawArgs], AppTrialCommandIO, StoreDatabase, controllerEffects(), alive(), ControllerMachine, option(), realMachine() (+7 more)

### Community 156 - "ref_node_path"
Cohesion: 0.03
Nodes (104): originalQuotaReceipts(), readWriterReceipts(), requireAssignedCandidate(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords (+96 more)

### Community 157 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (25): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+17 more)

### Community 158 - "admit-improvement.ts"
Cohesion: 0.23
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 159 - "provider-files.ts"
Cohesion: 0.21
Nodes (12): Admitted, admittedBinaries(), Binary, BWRAP_PATH, PINNED_DIRECTORIES, PINNED_PATHS, placeProviders(), PROVIDER_PATHS (+4 more)

### Community 161 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 162 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 163 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 164 - "reader_result.py"
Cohesion: 0.13
Nodes (10): capture(), collect(), claude_verdict(), codex_verdict(), envelope(), _no_constant(), read_bounded(), stream_events() (+2 more)

### Community 165 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (35): maintenancePolicies(), accessibilitySources(), reconcileSourceScan(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+27 more)

### Community 168 - "call-scope.ts"
Cohesion: 0.07
Nodes (54): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+46 more)

### Community 171 - "reader_result.py"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 172 - "ref_node_url"
Cohesion: 0.11
Nodes (16): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT (+8 more)

### Community 173 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 174 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 175 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 176 - "hashlib"
Cohesion: 0.17
Nodes (4): apg_page_url(), describe(), index_links(), sha()

### Community 177 - "pr-observation-shape.ts"
Cohesion: 0.33
Nodes (14): ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member(), MERGEABLE, PR_STATES (+6 more)

### Community 178 - "accessibility-sources.ts"
Cohesion: 0.12
Nodes (27): GitHubOperations, writerRefused(), writerSuccessor(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding (+19 more)

### Community 179 - "runner-report.ts"
Cohesion: 0.05
Nodes (52): Digest, Evidence, FailureAnswer, failureDigest(), FailureReceipt, HaltAnswer, haltCondition(), HaltReport (+44 more)

### Community 180 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 182 - "unsent-time.ts"
Cohesion: 0.20
Nodes (13): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, clearUnsent(), dueUnsent(), markUnsent() (+5 more)

### Community 183 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): CaptureRecipient, maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed, archiveBinding (+11 more)

### Community 184 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 185 - "kernel_image.py"
Cohesion: 0.24
Nodes (4): build_kernel(), _gunzip(), kernel_image(), KernelImageError

### Community 187 - ".getEffect"
Cohesion: 0.06
Nodes (72): HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard(), readBackOrThrow(), retryRead(), settleNotLanded(), AlertIssue (+64 more)

### Community 188 - "cec/issue-publication.ts"
Cohesion: 0.12
Nodes (14): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+6 more)

### Community 189 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 190 - "Foundation"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 191 - "cpio_newc"
Cohesion: 0.24
Nodes (7): build_initrd(), cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 192 - "stage-result-schema.ts"
Cohesion: 0.11
Nodes (18): ReleaseWaitSchema, citationFields, correctionFields, CurrentResultSchema, EvidenceSchema, FreshResultSchema, HistoricalFinding, HistoricalQAResult (+10 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 194 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 197 - "outbox.ts"
Cohesion: 0.08
Nodes (31): capabilityBlockedReviews(), latestReviews(), MessageInput, ctoInputIdentityMatches(), ctoInputRecovered(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved() (+23 more)

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 199 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 201 - "lesson-selection.ts"
Cohesion: 0.05
Nodes (59): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+51 more)

### Community 202 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 203 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 204 - "copy.ts"
Cohesion: 0.14
Nodes (21): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+13 more)

### Community 205 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 206 - "telemetry/report.ts"
Cohesion: 0.21
Nodes (16): TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 208 - "record-push.ts"
Cohesion: 0.20
Nodes (16): forwardUpdate(), pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection() (+8 more)

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 223 - "activeEffectId"
Cohesion: 0.08
Nodes (71): laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), ProjectProgress, readStatusEffect(), hasStatusWriteReceipt(), StatusTarget (+63 more)

### Community 224 - "deployment-fence.ts"
Cohesion: 0.22
Nodes (9): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+1 more)

### Community 227 - "ITFollowUps.tsx"
Cohesion: 0.67
Nodes (4): itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps()

### Community 236 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (43): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+35 more)

### Community 238 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 247 - "unsent-draft/resume.ts"
Cohesion: 0.15
Nodes (41): unsettledFor(), draftProvenanceRead(), harnessDraft(), checkEpisodeOwner(), PublishedTargetMoved, resumeEpisode(), admitStaleDraft(), Refresh (+33 more)

### Community 249 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1841 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `TicketJob`, `it-specialist.ts`, `coordination-pump.ts`, `source-review-evidence.ts`, `artifact`, `setup-stop-cap.ts`, `recovery/stopped-base-update.ts`, `assertDeliveryMayMutate`, `github-readiness.ts`, `publish-pr.ts`, `sanitize`, `resume-arrivals.ts`, `pre-tool-vendor-readback.ts`, `defaultPickupStatus`, `interrupted-work-recovery.ts`, `superseded-wiki-pr.ts`, `ticket-stage-runner.ts`, `cec.ts`, `deliveryInputSha256`, `shared.ts`, `IncidentLedger`, `OfficeScene.tsx`, `github-delivery.ts`, `owner-merged-stopped.ts`, `incidents.ts`, `OfficeSnapshot`, `process.ts`, `unsent-draft/facts.ts`, `marker-correction.ts`, `project-graphql.ts`, `agents.ts`, `restart-writer.ts`, `holdReason`, `state-parts.ts`, `investigations/ledger.ts`, `daily-cto.ts`, `publish-pr.ts`, `original-git.ts`, `delivery-retry.ts`, `indeterminate`, `local-config.ts`, `Refused`, `run-retrospective.ts`, `currentOutbox`, `.save`, `stopped-record.ts`, `retire-backlogged.ts`, `record-trigger.ts`, `sign-in-unpark.ts`, `contracts/stale-state.ts`, `push-credentials.ts`, `assignment-poll.ts`, `original-evidence.ts`, `stage-prompts.ts`, `trial-comment.ts`, `demand-facts.ts`, `scheduled-work.ts`, `jira-time.ts`, `owned-artifact.ts`, `candidate-child-context.ts`, `Ticket`, `.emit`, `deploy.ts`, `time-scope.ts`, `MaintenanceRun`, `pr-observation-graphql.ts`, `write-boundary.ts`, `store.ts`, `provider-observation.ts`, `cost-ledger.ts`, `superseded-base/assess.ts`, `github.ts`, `observe-github-merges.ts`, `session-bridge.ts`, `Offices`, `knowledge.ts`, `entry.ts`, `work.ts`, `identity-runtime.ts`, `controller-runtime.ts`, `ref_node_path`, `jira-attempts.ts`, `admit-improvement.ts`, `maintenance/maintenance.ts`, `accessibility-sources.ts`, `unsent-time.ts`, `.getEffect`, `cec/issue-publication.ts`, `lesson-selection.ts`, `copy.ts`, `record-push.ts`, `activeEffectId`, `judge-resumes.ts`, `unsent-draft/resume.ts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.041477589363904145 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `it-specialist.ts`, `coordination-pump.ts`, `artifact`, `cx`, `recovery/stopped-base-update.ts`, `assertDeliveryMayMutate`, `github-readiness.ts`, `publish-pr.ts`, `resume-arrivals.ts`, `interrupted-work-recovery.ts`, `superseded-wiki-pr.ts`, `ref_node_path`, `shared.ts`, `deliveryInputSha256`, `OfficeScene.tsx`, `github-delivery.ts`, `owner-merged-stopped.ts`, `call-scope.ts`, `OfficeSnapshot`, `unsent-draft/facts.ts`, `marker-correction.ts`, `project-graphql.ts`, `agents.ts`, `restart-writer.ts`, `holdReason`, `daily-cto.ts`, `publish-pr.ts`, `original-git.ts`, `delivery-retry.ts`, `.getEffect`, `local-config.ts`, `currentOutbox`, `outbox.ts`, `retire-backlogged.ts`, `record-trigger.ts`, `sign-in-unpark.ts`, `stopped-record.ts`, `assignment-poll.ts`, `original-evidence.ts`, `stage-prompts.ts`, `trial-comment.ts`, `record-push.ts`, `scheduled-work.ts`, `activeEffectId`, `candidate-child-context.ts`, `.emit`, `MaintenanceRun`, `store.ts`, `unsent-draft/resume.ts`, `superseded-base/assess.ts`, `observe-github-merges.ts`, `Store`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `Library.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07826546800634585 - nodes in this community are weakly interconnected._
- **Why does `sanitize()` connect `sanitize` to `setup-stop-cap.ts`, `assertDeliveryMayMutate`, `resume-arrivals.ts`, `pre-tool-vendor-readback.ts`, `interrupted-work-recovery.ts`, `pass.ts`, `IncidentLedger`, `service-health.ts`, `process.ts`, `marker-correction.ts`, `agents.ts`, `restart-writer.ts`, `runner-report.ts`, `investigations/ledger.ts`, `.save`, `outbox.ts`, `record-push.ts`, `trial-comment.ts`, `demand-facts.ts`, `Ticket`, `.emit`, `audit.ts`, `MaintenanceRun`, `spawn-command.ts`, `store.ts`, `provider-observation.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `coordination-pump.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07083667468591286 - nodes in this community are weakly interconnected._