# Graph Report - the-office  (2026-12-02)

## Corpus Check
- 1710 files · ~801,767 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 10202 nodes · 43684 edges · 214 communities (205 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1338 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `533e86fd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TicketJob
- superseded-wiki-pr.ts
- index.tsx
- accessibility-sources.ts
- source-review-evidence.ts
- FeatureWorkspace.tsx
- ref_node_path
- cx
- worker-runtime.ts
- triage.ts
- outbox.ts
- launch.mjs
- assertDeliveryMayMutate
- readBoundedNoFollowSync
- resume-step.ts
- incidents.ts
- publish-pr.ts
- security.ts
- resume-arrivals.ts
- defaultPickupStatus
- owned-artifact.ts
- features/workflow.ts
- bot-redo/request.ts
- ticket-stage-runner.ts
- run-directories.ts
- qa-plan-retry.ts
- ref_node_crypto
- codex-handoff.ts
- overseer-launch.mjs
- intake/admission.ts
- pass.ts
- IncidentLedger
- service-health.ts
- OfficeScene.tsx
- assignments.ts
- overseer-launch.mjs
- EffectIntent
- credential-spans.ts
- OfficeScene.tsx
- stopped-record.ts
- App.tsx
- features/commands.ts
- dependency-bots/adopt.ts
- http/commands.ts
- budget-ledger.ts
- cec/issue-publication.ts
- agents.ts
- jiraBinding
- restart-writer.ts
- currentAssignment
- ref_node_sqlite
- scheduled-captures.ts
- knowledge.ts
- daily-cto.ts
- worker-sandbox-run.ts
- project-bindings.ts
- intent.ts
- delivery-retry.ts
- marker-correction.ts
- local-config.ts
- Refused
- deploy-plan.ts
- launcher-run.ts
- run-retrospective.ts
- provider-evidence.ts
- proof-comment.ts
- reader-profiles.ts
- .save
- sanitize
- app-config.ts
- command
- retrospective-subject.ts
- checkpoint-completion.ts
- fact-bounds.ts
- subjectKey
- judge-resumes.ts
- rate-limit-samples.ts
- features.ts
- dependencies.ts
- quota-writer-attribution.ts
- trial-comment.ts
- deploy.ts
- useOfficePreferences.ts
- Role
- cases.ts
- builder_init.py
- scheduled-work.ts
- jira-time.ts
- reader_init.py
- guest-identity.ts
- MapView.tsx
- scheduler.ts
- cases.ts
- telemetry.ts
- backup-stores.ts
- refused-qa-result.ts
- notifications.ts
- coordination.ts
- builder_init.py
- build-image.ts
- continue-ownership-read.ts
- audit.ts
- original-cache.ts
- write-boundary.ts
- backup-stores.ts
- apk-package.ts
- stop-service.ts
- reader-layout.ts
- enrollment-gate.ts
- time-scope.ts
- it-specialist.ts
- pr-observation-graphql.ts
- process.ts
- audit-plan-candidates.cjs
- route-activation.ts
- installation-token.ts
- archive-plan.cjs
- run.ts
- provider-observation.ts
- cost-ledger.ts
- call-ledger.ts
- .emit
- LaunchDescription.swift
- observe-github-merges.ts
- Engine
- session-bridge.ts
- audit-plan-candidates.cjs
- common.cjs
- Offices
- weekly-rollup.ts
- viewer.js
- OfficeSnapshot
- diagnostic-snapshot.ts
- harness-baseline.ts
- session-context-file.ts
- stopped-base-checkout.ts
- entry.ts
- load.ts
- time-ledger.ts
- build-guest-launcher.mjs
- LessonReviewState.tsx
- plans.cjs
- viewer.js
- MachineRun
- refresh-issue-state.cjs
- routing.cjs
- work.ts
- poll-timings.ts
- build-guest-launcher.mjs
- codex-rollout.ts
- deploy-lock.ts
- recorded-gh-command.ts
- session-scope.ts
- check-job-agreement.ts
- QuotaGovernor
- restoreInPlace
- shared.ts
- jira-attempts.ts
- admit-improvement.ts
- provider-files.ts
- zip-inventory.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- reader_result.py
- JiraWorklogTransport
- packet-image.ts
- source_document.py
- investigations/ledger.ts
- Outbox.tsx
- reader_result.py
- reconcile-merges.cjs
- reconcile-merges.cjs
- inventoryFault
- capture-session-clone.py
- resume-control.ts
- runner-report.ts
- inventoryFault
- timed-statements.ts
- SessionBridge
- Foundation
- kernel_image.py
- .getEffect
- owner-merged-stopped.ts
- Foundation
- cpio_newc
- image-scan.ts
- common.cjs
- cpio_newc
- command-registry.ts
- MachineConfiguration.swift
- claude-session-inventory.ts
- knowledge/routes.ts
- extract-worker.mjs
- reuse-quality.mjs
- validate_wiki_pr_body.cjs
- telemetry/report.ts
- identity-runtime.ts
- session-snapshot-cleanup.ts
- .transaction
- session-snapshot-cleanup.ts
- routing.js
- routing.js
- slack-supersession.ts
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- redact-evidence.ts
- activeEffectId
- deployment-fence.ts
- cpio-newc.ts
- release-manifest.ts
- office-qa-handoff.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 615 edges
2. `TicketJob` - 366 edges
3. `digest()` - 289 edges
4. `GitHubDelivery` - 200 edges
5. `command()` - 178 edges
6. `holdReason()` - 167 edges
7. `currentAssignment()` - 165 edges
8. `artifact()` - 143 edges
9. `StageResult` - 136 edges
10. `OfficeSnapshot` - 128 edges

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
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`

## Communities (214 total, 9 thin omitted)

### Community 0 - "TicketJob"
Cohesion: 0.03
Nodes (184): containedFile(), currentBoundWorker(), NOT_AT_TARGET, writerRestartInstruction(), removeAdoptedClone(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore() (+176 more)

### Community 1 - "superseded-wiki-pr.ts"
Cohesion: 0.13
Nodes (46): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+38 more)

### Community 2 - "index.tsx"
Cohesion: 0.09
Nodes (60): OfficeProposal, RetrospectiveRecord, WeeklyRollup, authors, LinkedFeatures(), LearningCoverage(), lessonIssueFeedback(), LABELS (+52 more)

### Community 3 - "accessibility-sources.ts"
Cohesion: 0.08
Nodes (72): recheckBasePreflight(), Lane, MOVABLE, moveLane(), resolveLane(), CARD_STATUS_QUERY, cardStatus(), cardStatusFrom() (+64 more)

### Community 4 - "source-review-evidence.ts"
Cohesion: 0.05
Nodes (73): IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue, CaptureRecipient, captureRecipient(), maximumSealedCapture (+65 more)

### Community 5 - "FeatureWorkspace.tsx"
Cohesion: 0.09
Nodes (38): FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments(), MarkdownBody (+30 more)

### Community 6 - "ref_node_path"
Cohesion: 0.02
Nodes (339): ownershipReadHistory(), MISSING_SAVED_PLAN, ctoInputIdentityMatches(), ctoInputRecovered(), recoverCTOInput(), PrerequisitesSchema, closeoutReceipt(), quotaWriterReview() (+331 more)

### Community 7 - "cx"
Cohesion: 0.06
Nodes (115): SendMessage, FeatureList(), blockedSummary(), itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps(), ServiceHealthPanel() (+107 more)

### Community 8 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (35): SlackResultSchema, SlackVerificationSchema, candidateWorkspaceEnvironment(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief (+27 more)

### Community 9 - "triage.ts"
Cohesion: 0.03
Nodes (104): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+96 more)

### Community 10 - "outbox.ts"
Cohesion: 0.08
Nodes (47): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+39 more)

### Community 11 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 12 - "assertDeliveryMayMutate"
Cohesion: 0.08
Nodes (74): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), ProjectCard, AdmissionOwners, admittedOwners(), matchingOwner() (+66 more)

### Community 13 - "readBoundedNoFollowSync"
Cohesion: 0.09
Nodes (33): LOCAL_BINDINGS, readBoundedNoFollowSync(), validModelSetting(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options (+25 more)

### Community 14 - "resume-step.ts"
Cohesion: 0.13
Nodes (21): capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), QA_STAGES, REFUSED_RECEIPT, RefusedQAResult, Run (+13 more)

### Community 15 - "incidents.ts"
Cohesion: 0.07
Nodes (54): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+46 more)

### Community 16 - "publish-pr.ts"
Cohesion: 0.07
Nodes (77): runHarnessStage(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision() (+69 more)

### Community 17 - "security.ts"
Cohesion: 0.04
Nodes (69): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), isNotice(), readNotices(), close(), config (+61 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.12
Nodes (63): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+55 more)

### Community 19 - "defaultPickupStatus"
Cohesion: 0.12
Nodes (20): defaultPickupStatus(), Assign, Board, GitHubIssuePublisher, number(), same(), closingPull(), cmsOwns() (+12 more)

### Community 20 - "owned-artifact.ts"
Cohesion: 0.12
Nodes (28): BoundedBytes, BoundedRead, done(), readBoundedNoFollow(), reasonOf(), comparable(), EvidenceOutcome, recordRunEvidence() (+20 more)

### Community 21 - "features/workflow.ts"
Cohesion: 0.13
Nodes (14): featureById(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, Link, linkFeature(), publishFeature(), reconcilePublication() (+6 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.09
Nodes (65): MISSING_NATIVE_LINK, assertAutomationAuthority(), observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), merge() (+57 more)

### Community 23 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (91): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+83 more)

### Community 24 - "run-directories.ts"
Cohesion: 0.06
Nodes (78): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+70 more)

### Community 25 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 26 - "ref_node_crypto"
Cohesion: 0.17
Nodes (22): packedConsumerPnpmRepair(), sha256(), commandFeature(), reviewQuestions(), automaticIntakeWait(), assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput (+14 more)

### Community 27 - "codex-handoff.ts"
Cohesion: 0.05
Nodes (87): LedgerOptions, AttributedFailure, InvocationResult, NotDispatched, claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration() (+79 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.08
Nodes (68): reviewInstructions(), deliveryTask(), DeliveryTaskInput, DISCOVERY_GUIDANCE, compactSteps(), byteDigest(), pathWithin(), readReviewBytes() (+60 more)

### Community 29 - "intake/admission.ts"
Cohesion: 0.09
Nodes (53): Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+45 more)

### Community 30 - "pass.ts"
Cohesion: 0.04
Nodes (125): FailureEvent, failureLine(), header(), readStanding(), guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot() (+117 more)

### Community 31 - "IncidentLedger"
Cohesion: 0.07
Nodes (64): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+56 more)

### Community 32 - "service-health.ts"
Cohesion: 0.13
Nodes (21): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+13 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.12
Nodes (54): dispatchNightly(), requestDelivery(), assertFeatureGate(), bindFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+46 more)

### Community 34 - "assignments.ts"
Cohesion: 0.08
Nodes (37): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), AssignmentLookups (+29 more)

### Community 35 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 36 - "EffectIntent"
Cohesion: 0.15
Nodes (14): CommentReceipt, featureEffectGate(), AppTrialResult, nextStep(), trialResult(), SelectedWriter, EffectOperation, Effects (+6 more)

### Community 37 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 38 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (59): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+51 more)

### Community 39 - "stopped-record.ts"
Cohesion: 0.07
Nodes (62): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, MailCheckOutcome, mailboxFreeze() (+54 more)

### Community 40 - "App.tsx"
Cohesion: 0.06
Nodes (59): createConversationDrafts(), BrainDrawer(), App(), CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants, ElevatorPhase (+51 more)

### Community 41 - "features/commands.ts"
Cohesion: 0.07
Nodes (52): approveFeature(), createFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+44 more)

### Community 42 - "dependency-bots/adopt.ts"
Cohesion: 0.05
Nodes (68): quotaLinkedPR(), Execute, readBackOrThrow(), appendPage(), closingIssues(), publicationClosingQuery, publishedClosingIssues(), AlertIssue (+60 more)

### Community 43 - "http/commands.ts"
Cohesion: 0.06
Nodes (122): unsettledFor(), readQuotaCandidate(), retryRead(), forwardUpdate(), hasForwardReceipt(), pushArguments(), createdContentSha256(), draftProvenanceRead() (+114 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.10
Nodes (33): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+25 more)

### Community 45 - "cec/issue-publication.ts"
Cohesion: 0.12
Nodes (14): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+6 more)

### Community 46 - "agents.ts"
Cohesion: 0.03
Nodes (111): implementationWorkerContext(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope() (+103 more)

### Community 47 - "jiraBinding"
Cohesion: 0.08
Nodes (44): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+36 more)

### Community 48 - "restart-writer.ts"
Cohesion: 0.11
Nodes (37): nextAttemptAt(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker() (+29 more)

### Community 49 - "currentAssignment"
Cohesion: 0.05
Nodes (89): continueUnsealedQA(), entry(), readBoundRecovery(), readBoundResult(), inspect(), DraftAdmission, ref(), pendingQuotaWriter() (+81 more)

### Community 50 - "ref_node_sqlite"
Cohesion: 0.12
Nodes (17): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+9 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (59): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+51 more)

### Community 52 - "knowledge.ts"
Cohesion: 0.04
Nodes (57): normalizeStatement(), curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, INSTALLED (+49 more)

### Community 53 - "daily-cto.ts"
Cohesion: 0.06
Nodes (42): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts (+34 more)

### Community 54 - "worker-sandbox-run.ts"
Cohesion: 0.04
Nodes (94): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, storageOverlaps(), within() (+86 more)

### Community 55 - "project-bindings.ts"
Cohesion: 0.08
Nodes (41): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+33 more)

### Community 56 - "intent.ts"
Cohesion: 0.07
Nodes (44): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+36 more)

### Community 57 - "delivery-retry.ts"
Cohesion: 0.06
Nodes (76): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+68 more)

### Community 58 - "marker-correction.ts"
Cohesion: 0.04
Nodes (131): Classification, ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit() (+123 more)

### Community 59 - "local-config.ts"
Cohesion: 0.06
Nodes (57): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), assertFeaturePlanningConfig(), goalEvidencePath(), azureSchema, deploymentSchema (+49 more)

### Community 60 - "Refused"
Cohesion: 0.10
Nodes (54): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), conversationResolved(), canFileGithubIssue() (+46 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.18
Nodes (24): ActiveRelease, readActiveRelease(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken(), publishDurable() (+16 more)

### Community 62 - "launcher-run.ts"
Cohesion: 0.04
Nodes (70): serializeLaunchDescription(), attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS (+62 more)

### Community 63 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (60): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+52 more)

### Community 64 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 65 - "proof-comment.ts"
Cohesion: 0.20
Nodes (20): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+12 more)

### Community 66 - "reader-profiles.ts"
Cohesion: 0.11
Nodes (27): CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT (+19 more)

### Community 67 - ".save"
Cohesion: 0.09
Nodes (59): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+51 more)

### Community 68 - "sanitize"
Cohesion: 0.05
Nodes (72): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+64 more)

### Community 69 - "app-config.ts"
Cohesion: 0.13
Nodes (24): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+16 more)

### Community 70 - "command"
Cohesion: 0.05
Nodes (73): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+65 more)

### Community 71 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (44): bindLegacyRetries(), LEGACY_LIMIT, baselineLearning(), configureKnowledge(), declineLessonIssue(), reactivateLesson(), retireLesson(), maintenanceSubject() (+36 more)

### Community 72 - "checkpoint-completion.ts"
Cohesion: 0.19
Nodes (11): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks (+3 more)

### Community 73 - "fact-bounds.ts"
Cohesion: 0.19
Nodes (19): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+11 more)

### Community 74 - "subjectKey"
Cohesion: 0.04
Nodes (67): ConversationRetry, matchingRetry(), reconcileConversation(), dismissalLapse(), housekeepingLapse(), message(), recordKeys(), settleStaleState() (+59 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (48): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+40 more)

### Community 76 - "rate-limit-samples.ts"
Cohesion: 0.10
Nodes (12): GitHubCalls, AppPrincipals, WriteCredential, credentialOptions(), iso(), of(), RateLimitSamples, Reading (+4 more)

### Community 77 - "features.ts"
Cohesion: 0.09
Nodes (39): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+31 more)

### Community 78 - "dependencies.ts"
Cohesion: 0.19
Nodes (17): deliveryRetryDecisions(), compatible(), dependencyEligibility(), DependencyStores, issueKey(), PrerequisiteSchema, validatePrerequisites(), ownerCompletionCheckout() (+9 more)

### Community 79 - "quota-writer-attribution.ts"
Cohesion: 0.15
Nodes (18): attributedThread(), codexHome(), createdAt(), dayDirs(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+10 more)

### Community 80 - "trial-comment.ts"
Cohesion: 0.12
Nodes (35): ProofComment, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial() (+27 more)

### Community 81 - "deploy.ts"
Cohesion: 0.10
Nodes (52): abandon(), advance(), controllerOf(), DeployContext, DeployTimings, deploy(), exclusively(), unfinishedDeployments() (+44 more)

### Community 82 - "useOfficePreferences.ts"
Cohesion: 0.06
Nodes (29): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, releaseSoundEvents (+21 more)

### Community 83 - "Role"
Cohesion: 0.11
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+32 more)

### Community 84 - "cases.ts"
Cohesion: 0.10
Nodes (37): AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+29 more)

### Community 85 - "builder_init.py"
Cohesion: 0.09
Nodes (22): build_initrd(), build_kernel(), build_squashfs(), concatenated_reader(), _covers(), derive_material(), file_sha256(), main() (+14 more)

### Community 86 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (42): freshOwnershipRead(), settledSlackReadback(), slackRequestSettled(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+34 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 88 - "reader_init.py"
Cohesion: 0.06
Nodes (23): list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline(), publish() (+15 more)

### Community 89 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 90 - "MapView.tsx"
Cohesion: 0.04
Nodes (80): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace(), KnowledgeMotion (+72 more)

### Community 91 - "scheduler.ts"
Cohesion: 0.15
Nodes (14): Clock, OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+6 more)

### Community 92 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 93 - "telemetry.ts"
Cohesion: 0.10
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+19 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.09
Nodes (32): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, pythonTestCases(), BuilderDataPack (+24 more)

### Community 95 - "refused-qa-result.ts"
Cohesion: 0.12
Nodes (26): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+18 more)

### Community 96 - "notifications.ts"
Cohesion: 0.13
Nodes (18): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+10 more)

### Community 97 - "coordination.ts"
Cohesion: 0.05
Nodes (59): reconcileNoticeConfirmations(), dependencyCompletionKey(), deliverySource(), maintenancePolicies(), captureMaintenanceStep(), accessibilitySources(), reconcileSourceScan(), sourceReview() (+51 more)

### Community 98 - "builder_init.py"
Cohesion: 0.12
Nodes (31): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+23 more)

### Community 99 - "build-image.ts"
Cohesion: 0.08
Nodes (40): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+32 more)

### Community 100 - "continue-ownership-read.ts"
Cohesion: 0.25
Nodes (14): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+6 more)

### Community 101 - "audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 102 - "original-cache.ts"
Cohesion: 0.16
Nodes (15): Original, originalCacheObservation(), attemptTimestamp(), Run, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead (+7 more)

### Community 103 - "write-boundary.ts"
Cohesion: 0.15
Nodes (19): appCredential(), operatorRollbackCredential(), GitHubIdentityRuntime, appToken(), bindingOf(), changeDigest(), claimRefusal(), GitHubWriteOptions (+11 more)

### Community 104 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 105 - "apk-package.ts"
Cohesion: 0.10
Nodes (36): RFC-1952, AlpineSet, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault() (+28 more)

### Community 106 - "stop-service.ts"
Cohesion: 0.29
Nodes (11): holdFence(), installPlist(), bootout(), bootstrap(), Execute, serviceLoaded(), fileDigest(), SERVICE_LABEL (+3 more)

### Community 107 - "reader-layout.ts"
Cohesion: 0.13
Nodes (34): BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors(), fault() (+26 more)

### Community 108 - "enrollment-gate.ts"
Cohesion: 0.46
Nodes (12): eligibility(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding() (+4 more)

### Community 109 - "time-scope.ts"
Cohesion: 0.17
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 110 - "it-specialist.ts"
Cohesion: 0.11
Nodes (27): replacedReadback(), OwnerStepItem, ownerStepItems(), signIn(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved() (+19 more)

### Community 111 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (50): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), closingDirectives(), includeBody(), ObservedPR, readOpenPRs() (+42 more)

### Community 112 - "process.ts"
Cohesion: 0.12
Nodes (25): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+17 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.08
Nodes (28): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+20 more)

### Community 114 - "route-activation.ts"
Cohesion: 0.12
Nodes (35): conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), ActiveEntry, GitHubAppConfig, RouteEntry, appHistory() (+27 more)

### Community 115 - "installation-token.ts"
Cohesion: 0.16
Nodes (15): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, fetchTransport(), HttpsTransport, InstallationToken (+7 more)

### Community 116 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 117 - "run.ts"
Cohesion: 0.11
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_FIX_PROMPT, OfficeFixResult (+18 more)

### Community 118 - "provider-observation.ts"
Cohesion: 0.08
Nodes (41): correlatedBuild(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), Azure, azurePipelines(), outcome(), Read (+33 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (26): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+18 more)

### Community 120 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 121 - ".emit"
Cohesion: 0.05
Nodes (55): currentOutbox(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), adoptDependencyBot() (+47 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.18
Nodes (24): slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+16 more)

### Community 123 - "observe-github-merges.ts"
Cohesion: 0.11
Nodes (26): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+18 more)

### Community 124 - "Engine"
Cohesion: 0.08
Nodes (11): checkMail(), drainMail(), requestMail(), enableNightly(), noQuotaHold, ResumeProject, drainMaintenance(), reconcileMaintenance() (+3 more)

### Community 125 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 126 - "audit-plan-candidates.cjs"
Cohesion: 0.15
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 127 - "common.cjs"
Cohesion: 0.20
Nodes (19): connections(), fs, main(), path, slash(), collect(), add(), frontmatterTarget() (+11 more)

### Community 128 - "Offices"
Cohesion: 0.15
Nodes (3): writerOutbox(), InFlightOperations, Offices

### Community 129 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (34): deliveryMetrics(), median(), expireLearningPackets(), packetReferences(), learningMetrics(), expireLessons(), expiring(), graduateLessons() (+26 more)

### Community 130 - "viewer.js"
Cohesion: 0.12
Nodes (17): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+9 more)

### Community 131 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (77): metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), WriterReads, sameOwnerSteps(), knowledgeOutbox() (+69 more)

### Community 132 - "diagnostic-snapshot.ts"
Cohesion: 0.15
Nodes (19): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), nativeDeliveryResolved(), archiveOldReports(), RETAINED_REPORTS (+11 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.17
Nodes (18): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+10 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 135 - "stopped-base-checkout.ts"
Cohesion: 0.08
Nodes (41): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+33 more)

### Community 136 - "entry.ts"
Cohesion: 0.12
Nodes (14): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+6 more)

### Community 137 - "load.ts"
Cohesion: 0.27
Nodes (11): ENTRY_MAX_BYTES, ENTRY_MAX_COUNT, errorCode(), loadPlaybook(), NODE_FILES, PLAYBOOK_FOLDER, PlaybookFiles, playbookFolder() (+3 more)

### Community 138 - "time-ledger.ts"
Cohesion: 0.18
Nodes (16): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, missedSinceVerified(), readBackTime() (+8 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.12
Nodes (16): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+8 more)

### Community 140 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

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
Cohesion: 0.13
Nodes (28): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 146 - "work.ts"
Cohesion: 0.10
Nodes (27): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, PublishedTargetEpisode (+19 more)

### Community 147 - "poll-timings.ts"
Cohesion: 0.15
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 148 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 149 - "codex-rollout.ts"
Cohesion: 0.33
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 150 - "deploy-lock.ts"
Cohesion: 0.36
Nodes (6): acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner()

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.13
Nodes (6): DataPack, newc_index(), TreeSources, scratch_run_id(), take_scratch(), Refused

### Community 152 - "session-scope.ts"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 153 - "check-job-agreement.ts"
Cohesion: 0.52
Nodes (6): CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED

### Community 155 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 156 - "shared.ts"
Cohesion: 0.04
Nodes (84): comparableSlackText(), labelIsUrl(), outputs, originalQuotaReceipts(), read(), maintenanceCandidate(), interruptAdoptions(), observePrerequisites() (+76 more)

### Community 157 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (24): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+16 more)

### Community 158 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 159 - "provider-files.ts"
Cohesion: 0.19
Nodes (13): CODEX_EXECUTABLES, Admitted, admittedBinaries(), Binary, BWRAP_PATH, PINNED_DIRECTORIES, PINNED_PATHS, placeProviders() (+5 more)

### Community 160 - "zip-inventory.ts"
Cohesion: 0.60
Nodes (4): attemptArchive(), descriptorEnd(), validExtraFields(), zipInventory()

### Community 161 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 162 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 163 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 164 - "reader_result.py"
Cohesion: 0.15
Nodes (10): collect(), claude_verdict(), codex_verdict(), envelope(), frame(), _no_constant(), read_bounded(), stream_events() (+2 more)

### Community 166 - "packet-image.ts"
Cohesion: 0.18
Nodes (16): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntry, PacketEntryName, PacketImage (+8 more)

### Community 167 - "source_document.py"
Cohesion: 0.16
Nodes (5): apg_page_url(), describe(), DocumentText, index_links(), sha()

### Community 169 - "investigations/ledger.ts"
Cohesion: 0.16
Nodes (19): acceptedCompletionResolution(), investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUps(), investigationHeld(), interruptedQARerunResolution(), investigationResolution() (+11 more)

### Community 170 - "Outbox.tsx"
Cohesion: 0.06
Nodes (59): ChatMarkdown(), Conversation(), ConversationDraft, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions() (+51 more)

### Community 171 - "reader_result.py"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.16
Nodes (12): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT (+4 more)

### Community 173 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 175 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 178 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 179 - "runner-report.ts"
Cohesion: 0.05
Nodes (54): Digest, Evidence, FailureAnswer, failureDigest(), FailureReceipt, HaltAnswer, haltCondition(), HaltReport (+46 more)

### Community 181 - "inventoryFault"
Cohesion: 0.21
Nodes (13): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+5 more)

### Community 182 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 183 - "SessionBridge"
Cohesion: 0.52
Nodes (5): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 184 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 185 - "kernel_image.py"
Cohesion: 0.29
Nodes (3): _gunzip(), kernel_image(), KernelImageError

### Community 187 - ".getEffect"
Cohesion: 0.07
Nodes (53): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+45 more)

### Community 188 - "owner-merged-stopped.ts"
Cohesion: 0.06
Nodes (50): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), moveAside(), moveBack(), purgeRemoved(), purging (+42 more)

### Community 190 - "Foundation"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 191 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 193 - "image-scan.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 194 - "common.cjs"
Cohesion: 0.10
Nodes (26): main(), parse(), fs, main(), parse(), path, atomicWrite(), crypto (+18 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 196 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 199 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 201 - "knowledge/routes.ts"
Cohesion: 0.09
Nodes (29): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+21 more)

### Community 203 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 204 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 205 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 206 - "telemetry/report.ts"
Cohesion: 0.23
Nodes (15): TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares() (+7 more)

### Community 208 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (26): KeychainKeySource, Execute, keychainKeySource(), AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING (+18 more)

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 210 - ".transaction"
Cohesion: 0.12
Nodes (34): featureItemComplete(), reconcileFeatureCompletion(), readEvidence(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, requestReplan() (+26 more)

### Community 211 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 222 - "redact-evidence.ts"
Cohesion: 0.15
Nodes (16): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+8 more)

### Community 223 - "activeEffectId"
Cohesion: 0.10
Nodes (39): quotaEffects(), readQuotaEffects(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), ProjectProgress, readStatusEffect() (+31 more)

### Community 224 - "deployment-fence.ts"
Cohesion: 0.32
Nodes (5): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest()

### Community 225 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 232 - "release-manifest.ts"
Cohesion: 0.10
Nodes (25): [cmd,...rawArgs], runningRevision(), runningRevision(), AppTrialCommandIO, runtimeRevision(), PIN_ENTRY, pinCommand(), BUILD_ENV (+17 more)

### Community 236 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1773 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `TicketJob`, `superseded-wiki-pr.ts`, `accessibility-sources.ts`, `source-review-evidence.ts`, `ref_node_path`, `worker-runtime.ts`, `assertDeliveryMayMutate`, `readBoundedNoFollowSync`, `resume-step.ts`, `publish-pr.ts`, `security.ts`, `resume-arrivals.ts`, `defaultPickupStatus`, `owned-artifact.ts`, `features/workflow.ts`, `bot-redo/request.ts`, `ticket-stage-runner.ts`, `ref_node_crypto`, `overseer-launch.mjs`, `intake/admission.ts`, `IncidentLedger`, `OfficeScene.tsx`, `assignments.ts`, `EffectIntent`, `features/commands.ts`, `dependency-bots/adopt.ts`, `http/commands.ts`, `cec/issue-publication.ts`, `agents.ts`, `jiraBinding`, `restart-writer.ts`, `currentAssignment`, `ref_node_sqlite`, `knowledge.ts`, `daily-cto.ts`, `project-bindings.ts`, `intent.ts`, `delivery-retry.ts`, `marker-correction.ts`, `Refused`, `run-retrospective.ts`, `proof-comment.ts`, `.save`, `sanitize`, `command`, `retrospective-subject.ts`, `checkpoint-completion.ts`, `fact-bounds.ts`, `subjectKey`, `judge-resumes.ts`, `rate-limit-samples.ts`, `dependencies.ts`, `trial-comment.ts`, `scheduled-work.ts`, `jira-time.ts`, `scheduler.ts`, `notifications.ts`, `coordination.ts`, `builder_init.py`, `continue-ownership-read.ts`, `audit.ts`, `write-boundary.ts`, `enrollment-gate.ts`, `time-scope.ts`, `it-specialist.ts`, `pr-observation-graphql.ts`, `process.ts`, `route-activation.ts`, `run.ts`, `provider-observation.ts`, `cost-ledger.ts`, `.emit`, `observe-github-merges.ts`, `Engine`, `session-bridge.ts`, `Offices`, `weekly-rollup.ts`, `viewer.js`, `OfficeSnapshot`, `diagnostic-snapshot.ts`, `stopped-base-checkout.ts`, `time-ledger.ts`, `poll-timings.ts`, `jira-attempts.ts`, `admit-improvement.ts`, `investigations/ledger.ts`, `.getEffect`, `owner-merged-stopped.ts`, `knowledge/routes.ts`, `identity-runtime.ts`, `.transaction`, `activeEffectId`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.030329380764163374 - nodes in this community are weakly interconnected._
- **Why does `sanitizeObject()` connect `ref_node_path` to `TicketJob`, `diagnostic-snapshot.ts`, `worker-runtime.ts`, `security.ts`, `owned-artifact.ts`, `ticket-stage-runner.ts`, `shared.ts`, `EffectIntent`, `agents.ts`, `ref_node_sqlite`, `knowledge.ts`, `daily-cto.ts`, `project-bindings.ts`, `local-config.ts`, `sanitize`, `command`, `subjectKey`, `quota-writer-attribution.ts`, `run.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `superseded-wiki-pr.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12670068027210885 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `TicketJob`, `weekly-rollup.ts`, `viewer.js`, `accessibility-sources.ts`, `source-review-evidence.ts`, `ref_node_path`, `stopped-base-checkout.ts`, `worker-runtime.ts`, `time-ledger.ts`, `outbox.ts`, `readBoundedNoFollowSync`, `publish-pr.ts`, `security.ts`, `defaultPickupStatus`, `poll-timings.ts`, `features/workflow.ts`, `ticket-stage-runner.ts`, `shared.ts`, `intake/admission.ts`, `admit-improvement.ts`, `IncidentLedger`, `service-health.ts`, `jira-attempts.ts`, `features/commands.ts`, `http/commands.ts`, `budget-ledger.ts`, `cec/issue-publication.ts`, `agents.ts`, `jiraBinding`, `restart-writer.ts`, `currentAssignment`, `worker-sandbox-run.ts`, `project-bindings.ts`, `intent.ts`, `.getEffect`, `owner-merged-stopped.ts`, `deploy-plan.ts`, `proof-comment.ts`, `.save`, `command-registry.ts`, `checkpoint-completion.ts`, `knowledge/routes.ts`, `rate-limit-samples.ts`, `dependencies.ts`, `identity-runtime.ts`, `deploy.ts`, `.transaction`, `jira-time.ts`, `scheduler.ts`, `activeEffectId`, `notifications.ts`, `coordination.ts`, `builder_init.py`, `continue-ownership-read.ts`, `release-manifest.ts`, `stop-service.ts`, `process.ts`, `provider-observation.ts`, `cost-ledger.ts`, `.emit`, `Engine`, `session-bridge.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08645690834473324 - nodes in this community are weakly interconnected._