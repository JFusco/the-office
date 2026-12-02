# Graph Report - the-office  (2026-12-02)

## Corpus Check
- 1694 files · ~794,158 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 10099 nodes · 43272 edges · 231 communities (222 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1338 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6cc55b08`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- OfficeSnapshot
- source-review-evidence.ts
- processGroupAlive
- cost-ledger.ts
- run-directories.ts
- cec.ts
- cx
- .transaction
- launcher-run.ts
- artifact
- outbox.ts
- build-image.ts
- decide-review.ts
- RateLimitSamples
- reader-layout.ts
- .getEffect
- index.tsx
- pass.ts
- pilot-delivery.ts
- digest
- judge-resumes.ts
- ref_node_crypto
- superseded-wiki-pr.ts
- assertDeliveryMayMutate
- write-boundary.ts
- json
- run-model.ts
- implementation-recovery.ts
- overseer-launch.mjs
- outbox.ts
- inspect-closed-plan.ts
- stopped-record.ts
- incidents/routes.ts
- OfficeScene.tsx
- jiraBinding
- constellation-runtime.ts
- Ticket
- time-scope.ts
- sandbox-qualification.ts
- trial-comment.ts
- Role
- deploy.ts
- verifyRepairCandidate
- poll-timings.ts
- budget-ledger.ts
- slack-mapping.ts
- blocker-followups.ts
- worker-runtime.ts
- requests.ts
- App.tsx
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- observe-github-merges.ts
- qa/assignment.ts
- recovery/stopped-base-update.ts
- project-bindings.ts
- SourceScanArchive
- run-accounting.ts
- MapView.tsx
- Refused
- shared.ts
- source_document.py
- EffectIntent
- QuestionStepper.tsx
- credential-spans.ts
- contracts/stale-state.ts
- OrgChart.tsx
- sanitize
- route-activation.ts
- agents.ts
- index.ts
- operationPaths
- incidents.ts
- guest-identity.ts
- time-ledger.ts
- features.ts
- project-binding-blocks.ts
- runner-report.ts
- entry.ts
- GitHubDelivery
- triage.ts
- accessibility-sources.ts
- record-trigger.ts
- cases.ts
- assignment-poll.ts
- release-identity.ts
- jira-time.ts
- MaintenanceRun
- wiki-graph.cjs
- deploy-plan.ts
- jira-attempts.ts
- office-config.ts
- provider-observation.ts
- backup-stores.ts
- api-routes.ts
- apk-package.ts
- builder-recipe.ts
- builder_init.py
- authorize.ts
- Store
- it-specialist.ts
- pr-observation-graphql.ts
- archive-plan.cjs
- spawn-command.ts
- service-health.ts
- provider-files.ts
- call-scope.ts
- Offices
- common.cjs
- goal-reviews.ts
- reuse-quality.mjs
- copy.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- reader-profiles.ts
- session-context-client.ts
- work.ts
- scheduled-work.ts
- ref_node_child_process
- knowledge.ts
- LaunchDescription.swift
- Inspector.tsx
- lesson-selection.ts
- Coordinator
- offices.ts
- identity-runtime.ts
- bare-value.ts
- TelemetryPanel.tsx
- viewer.js
- .emit
- digest
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- remove-candidate.ts
- sign-in-unpark.ts
- controller-runtime.ts
- build-guest-launcher.mjs
- checkpoint-completion.ts
- plans.cjs
- local-config.ts
- intent.ts
- refresh-issue-state.cjs
- goal-reporting.ts
- investigations/ledger.ts
- weekly-rollup.ts
- reconcileGitHubWrite
- timed-statements.ts
- state-parts.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- build-overseer-launcher.mjs
- readBoundedNoFollowSync
- assignments.ts
- kernel-image.ts
- marker-interruption.ts
- ticket-evidence.ts
- launcher-state.mjs
- packet-image.ts
- indeterminate
- process-group.mjs
- security.ts
- continue-access-only-plan.ts
- Refused
- store.ts
- fault
- hashlib
- return-marked-candidate.ts
- reader_result.py
- reconcile-merges.cjs
- interrupted-work-recovery.ts
- follow-production.ts
- features/commands.ts
- maintenance/maintenance.ts
- marker-correction-task.ts
- assess.ts
- validate_wiki_pr_body.cjs
- metadata-park-words.ts
- inventoryFault
- redactEvidence
- currentAssignment
- launch.mjs
- restoreInPlace
- run.ts
- validate-stage.ts
- marker-correction.ts
- capture-session-clone.py
- Foundation
- ref_zod
- it-report.ts
- image-scan.ts
- DeviceSlice
- cpio_newc
- conversations/slack.ts
- projects.ts
- MachineConfiguration.swift
- original-git.ts
- validate_pr_body.cjs
- check.cjs
- extract-worker.mjs
- diagnostic-snapshot.ts
- release-marker-policy.ts
- cpio-newc.ts
- resume-control.ts
- mailbox.ts
- release-marker-stop.ts
- session-snapshot-cleanup.ts
- DailyCTO.tsx
- record-push.ts
- routing.js
- merge-summary.ts
- claude-session-inventory.ts
- slack-supersession.ts
- helper.mjs
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- telemetry/report.ts
- salvage-worktree.ts
- command-registry.ts
- qa-case-attestation.ts
- incident-command.ts
- brain-maintenance.ts
- ITFollowUps.tsx
- packed-consumer-pnpm.ts
- deploy-command.ts
- preferences-store.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 606 edges
2. `TicketJob` - 361 edges
3. `digest()` - 281 edges
4. `GitHubDelivery` - 198 edges
5. `command()` - 178 edges
6. `holdReason()` - 165 edges
7. `currentAssignment()` - 165 edges
8. `artifact()` - 141 edges
9. `StageResult` - 136 edges
10. `OfficeSnapshot` - 126 edges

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

## Communities (231 total, 9 thin omitted)

### Community 0 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (57): knowledgeOutbox(), Conversation(), ConversationDraft, createConversationDrafts(), LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS (+49 more)

### Community 1 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (54): assertActionableFinding(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue, checkedScope, compareSource() (+46 more)

### Community 2 - "processGroupAlive"
Cohesion: 0.13
Nodes (27): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadHistory(), ownershipReadSource() (+19 more)

### Community 3 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (26): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+18 more)

### Community 4 - "run-directories.ts"
Cohesion: 0.05
Nodes (79): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+71 more)

### Community 5 - "cec.ts"
Cohesion: 0.05
Nodes (67): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), movedHeadNote() (+59 more)

### Community 6 - "cx"
Cohesion: 0.07
Nodes (103): SendMessage, FeatureList(), blockedSummary(), ServiceHealthPanel(), followUp(), labels, ServiceHealthRow(), BlockerFollowups() (+95 more)

### Community 7 - ".transaction"
Cohesion: 0.11
Nodes (40): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), helperTelemetry(), DELAYS, MAX_EXECUTIONS (+32 more)

### Community 8 - "launcher-run.ts"
Cohesion: 0.04
Nodes (69): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+61 more)

### Community 9 - "artifact"
Cohesion: 0.06
Nodes (82): partialLocalCleanupCandidate(), completedPRReview(), completedPRReviews(), completedPreparation(), savedActivationFailure(), savedAdmissionUnresolved(), SavedCandidateAdmission, savedCandidateAdmission() (+74 more)

### Community 10 - "outbox.ts"
Cohesion: 0.06
Nodes (79): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+71 more)

### Community 11 - "build-image.ts"
Cohesion: 0.08
Nodes (36): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+28 more)

### Community 12 - "decide-review.ts"
Cohesion: 0.09
Nodes (55): assertRecoveredImplementationApproach(), deliveryNextStage(), quotaWriterReview(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, reviewEvidenceProblem() (+47 more)

### Community 13 - "RateLimitSamples"
Cohesion: 0.13
Nodes (7): GitHubCalls, AppPrincipals, QuotaGovernor, iso(), of(), RateLimitSamples, view()

### Community 14 - "reader-layout.ts"
Cohesion: 0.12
Nodes (35): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors() (+27 more)

### Community 15 - ".getEffect"
Cohesion: 0.04
Nodes (144): recheckBasePreflight(), initialBacklog(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE (+136 more)

### Community 16 - "index.tsx"
Cohesion: 0.07
Nodes (83): OutboxSavedImplementation(), apply(), review(), authors, FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps (+75 more)

### Community 17 - "pass.ts"
Cohesion: 0.03
Nodes (149): FailureAnswer, FailureEvent, failureLine(), HaltAnswer, LINE_LIMIT, BILLING_MODE, guardPresent(), overseerCommand() (+141 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (74): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+66 more)

### Community 19 - "digest"
Cohesion: 0.07
Nodes (75): Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision(), readDescriptionHistory() (+67 more)

### Community 20 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (49): absent(), IncidentLedger, boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names() (+41 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.12
Nodes (60): canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume() (+52 more)

### Community 22 - "superseded-wiki-pr.ts"
Cohesion: 0.05
Nodes (125): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+117 more)

### Community 23 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (85): assertDeliveryMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+77 more)

### Community 24 - "write-boundary.ts"
Cohesion: 0.10
Nodes (31): GitHubAppConfig, AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS (+23 more)

### Community 25 - "json"
Cohesion: 0.10
Nodes (33): incidentNotices(), NOTICE_KINDS, readNotices(), STATUS, classify(), isRestoration(), KEY, newer() (+25 more)

### Community 26 - "run-model.ts"
Cohesion: 0.05
Nodes (90): LedgerOptions, AttributedFailure, NotDispatched, claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration(), CodexIdentity (+82 more)

### Community 27 - "implementation-recovery.ts"
Cohesion: 0.05
Nodes (103): containedFile(), recordJobApproach(), PrerequisitesSchema, pendingPreparationCheck(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration() (+95 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "outbox.ts"
Cohesion: 0.06
Nodes (56): jiraQueueProgress(), nextStage(), metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), OwnerStepItem (+48 more)

### Community 30 - "inspect-closed-plan.ts"
Cohesion: 0.21
Nodes (11): closedReadonlyPlan(), Document, document(), entryExists(), inspectClosedQAPlan(), reviewedPlanGuidance, reviewedPlanGuideDigest, qaRunDirectory() (+3 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.07
Nodes (65): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+57 more)

### Community 32 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (59): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+51 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (63): labels, displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+55 more)

### Community 34 - "jiraBinding"
Cohesion: 0.09
Nodes (59): Intake, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+51 more)

### Community 35 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (36): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+28 more)

### Community 36 - "Ticket"
Cohesion: 0.11
Nodes (28): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+20 more)

### Community 37 - "time-scope.ts"
Cohesion: 0.17
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 38 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (95): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode() (+87 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.07
Nodes (68): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+60 more)

### Community 40 - "Role"
Cohesion: 0.14
Nodes (17): Clock, DeliverySlot, OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+9 more)

### Community 41 - "deploy.ts"
Cohesion: 0.14
Nodes (37): abandon(), advance(), controllerOf(), deploy(), DEPLOY_STEPS, DeployFacts, RollbackFacts, append() (+29 more)

### Community 42 - "verifyRepairCandidate"
Cohesion: 0.07
Nodes (75): unsettledFor(), readQuotaCandidate(), retryRead(), createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict, Candidate, publicationRefs() (+67 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.16
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (61): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+53 more)

### Community 45 - "slack-mapping.ts"
Cohesion: 0.16
Nodes (23): currentOutbox(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), Input, resolveBoundInvestigations(), supersedeSlackDelivery() (+15 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (51): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), conversationResolved(), canFileGithubIssue() (+43 more)

### Community 47 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (64): candidateWorkspaceEnvironment(), assignmentSubject(), lessonPurpose(), catalogLine(), assertBriefingScope(), taskBriefing(), LOCAL_BINDINGS, toolActivity() (+56 more)

### Community 48 - "requests.ts"
Cohesion: 0.08
Nodes (57): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+49 more)

### Community 49 - "App.tsx"
Cohesion: 0.04
Nodes (79): OfficeProposal, RetrospectiveRecord, WeeklyRollup, Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish() (+71 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (50): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+42 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (55): dispatchNightly(), requestDelivery(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+47 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.07
Nodes (23): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), dailyReviewDate(), reviewWeekday(), Briefing, saveReviewBriefing() (+15 more)

### Community 53 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 54 - "qa/assignment.ts"
Cohesion: 0.13
Nodes (25): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+17 more)

### Community 55 - "recovery/stopped-base-update.ts"
Cohesion: 0.09
Nodes (45): closeoutRequestResolved(), preparationRequestResolved(), scopeRepairRequestResolved(), assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, CoverageRow, Hash (+37 more)

### Community 56 - "project-bindings.ts"
Cohesion: 0.10
Nodes (36): AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+28 more)

### Community 57 - "SourceScanArchive"
Cohesion: 0.20
Nodes (5): CaptureRecipient, ArchiveBinding, ScanOrigin, ExpiredSourceArchive, SourceScanArchive

### Community 58 - "run-accounting.ts"
Cohesion: 0.06
Nodes (51): attributedThread(), add(), CodexRequest, CodexRollout, CodexTokens, FIELDS, codexHome(), parseCodexRollout() (+43 more)

### Community 59 - "MapView.tsx"
Cohesion: 0.06
Nodes (59): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity() (+51 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (23): list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline(), publish() (+15 more)

### Community 61 - "shared.ts"
Cohesion: 0.04
Nodes (140): pendingQuotaWriter(), writerRestartInstruction(), removeAdoptedClone(), namedRepairIds(), deliveryAdmission(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput (+132 more)

### Community 62 - "source_document.py"
Cohesion: 0.16
Nodes (5): apg_page_url(), describe(), DocumentText, index_links(), sha()

### Community 63 - "EffectIntent"
Cohesion: 0.07
Nodes (28): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+20 more)

### Community 64 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 65 - "credential-spans.ts"
Cohesion: 0.07
Nodes (42): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+34 more)

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.04
Nodes (55): ConversationRetry, matchingRetry(), reconcileConversation(), message(), recordKeys(), settleStaleState(), SettlementWorld, conversationMapping (+47 more)

### Community 67 - "OrgChart.tsx"
Cohesion: 0.11
Nodes (34): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+26 more)

### Community 68 - "sanitize"
Cohesion: 0.09
Nodes (28): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+20 more)

### Community 69 - "route-activation.ts"
Cohesion: 0.08
Nodes (50): ActiveEntry, effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive() (+42 more)

### Community 70 - "agents.ts"
Cohesion: 0.04
Nodes (67): implementationWorkerContext(), cecReconcilePrompt(), RefusedQAResult, savedStageCompletion(), assertContinuableWorktree(), CONTINUABLE, continuationPrompt(), MAX_CONTINUATIONS (+59 more)

### Community 71 - "index.ts"
Cohesion: 0.08
Nodes (29): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+21 more)

### Community 72 - "operationPaths"
Cohesion: 0.22
Nodes (12): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), operationPaths(), createDeployToken(), readDeployToken() (+4 more)

### Community 73 - "incidents.ts"
Cohesion: 0.06
Nodes (70): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, PacketInput, digest(), fingerprint() (+62 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "time-ledger.ts"
Cohesion: 0.21
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, clearUnsent(), dueUnsent() (+6 more)

### Community 76 - "features.ts"
Cohesion: 0.13
Nodes (31): eligibility(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight() (+23 more)

### Community 77 - "project-binding-blocks.ts"
Cohesion: 0.18
Nodes (20): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+12 more)

### Community 78 - "runner-report.ts"
Cohesion: 0.08
Nodes (28): Digest, Evidence, failureDigest(), FailureReceipt, haltCondition(), RUNNER_PROJECT, forwardFailures(), forwardIntent() (+20 more)

### Community 79 - "entry.ts"
Cohesion: 0.11
Nodes (23): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+15 more)

### Community 80 - "GitHubDelivery"
Cohesion: 0.04
Nodes (106): queueMergeNotice(), notOwned(), resumeProviderReviews(), DependencyStores, GitHubDelivery, mergedByOwner(), observe(), mergedByOfficeBot() (+98 more)

### Community 81 - "triage.ts"
Cohesion: 0.03
Nodes (107): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+99 more)

### Community 82 - "accessibility-sources.ts"
Cohesion: 0.18
Nodes (21): accessibilitySources(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue() (+13 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.07
Nodes (53): bindLegacyRetries(), LEGACY_LIMIT, deliveryMetrics(), median(), baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES (+45 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (153): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), deliveryIntakeBlocker(), handsOff(), Admission, admit() (+145 more)

### Community 86 - "release-identity.ts"
Cohesion: 0.15
Nodes (26): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+18 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.09
Nodes (38): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+30 more)

### Community 88 - "MaintenanceRun"
Cohesion: 0.12
Nodes (29): closingPull(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), latestProposalGroup() (+21 more)

### Community 89 - "wiki-graph.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.07
Nodes (48): [cmd,...rawArgs], runningRevision(), runningRevision(), AppTrialCommandIO, DATA, ROOT, runtimeRevision(), PIN_ENTRY (+40 more)

### Community 91 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (29): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+21 more)

### Community 92 - "office-config.ts"
Cohesion: 0.10
Nodes (23): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), PORT, RequestContext, ServiceContext, OfficeConfigInputs (+15 more)

### Community 93 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 95 - "api-routes.ts"
Cohesion: 0.13
Nodes (23): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), isNotice(), goalHistory(), apiRoute(), codeGraphBlob() (+15 more)

### Community 96 - "apk-package.ts"
Cohesion: 0.11
Nodes (30): RFC-1952, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords() (+22 more)

### Community 97 - "builder-recipe.ts"
Cohesion: 0.09
Nodes (34): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, ApkKey (+26 more)

### Community 98 - "builder_init.py"
Cohesion: 0.09
Nodes (22): build_initrd(), build_kernel(), build_squashfs(), concatenated_reader(), _covers(), derive_material(), file_sha256(), main() (+14 more)

### Community 99 - "authorize.ts"
Cohesion: 0.07
Nodes (51): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+43 more)

### Community 100 - "Store"
Cohesion: 0.04
Nodes (22): GitHubFeaturePublisher, JiraFeaturePublisher, FeatureReviewRunner, FeatureWorkflow, GitHubMonitor, noQuotaHold, QuotaGate, RepairWaitEntry (+14 more)

### Community 101 - "it-specialist.ts"
Cohesion: 0.16
Nodes (18): replacedReadback(), boardPreflightCandidate(), heldFor(), recoverBoardPreflights(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery() (+10 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (51): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), closingDirectives(), includeBody(), ObservedPR, readOpenPRs() (+43 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.14
Nodes (23): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+15 more)

### Community 105 - "service-health.ts"
Cohesion: 0.14
Nodes (20): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+12 more)

### Community 106 - "provider-files.ts"
Cohesion: 0.16
Nodes (20): buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, CODEX_EXECUTABLES, sha256(), Admitted (+12 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.06
Nodes (60): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+52 more)

### Community 108 - "Offices"
Cohesion: 0.08
Nodes (17): normalizeStatement(), decideOfficeProposal(), mirrorOfficeKnowledge(), OfficeKnowledgeStore, proposeOfficeLessons(), retireOfficeLesson(), Input, promoteNoteLesson() (+9 more)

### Community 109 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 110 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (22): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob (+14 more)

### Community 111 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 112 - "copy.ts"
Cohesion: 0.19
Nodes (17): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+9 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.11
Nodes (28): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+20 more)

### Community 116 - "reader-profiles.ts"
Cohesion: 0.15
Nodes (20): CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CLAUDE_EFFORTS, CLAUDE_TOOLS (+12 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+11 more)

### Community 118 - "work.ts"
Cohesion: 0.15
Nodes (18): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+10 more)

### Community 119 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (44): freshOwnershipRead(), settledSlackReadback(), slackRequestSettled(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+36 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.10
Nodes (24): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+16 more)

### Community 121 - "knowledge.ts"
Cohesion: 0.08
Nodes (36): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), distinct(), identity() (+28 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "Inspector.tsx"
Cohesion: 0.15
Nodes (24): BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), breadcrumb(), DrawerEntry, drawerPageState(), DrawerPath (+16 more)

### Community 124 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (44): guidanceExcerpt(), officeKnowledgeSnapshot(), LessonBrainAudit, LessonBrainOverlap, lessonForProject(), INSTALLED, installedLesson(), Bucket (+36 more)

### Community 125 - "Coordinator"
Cohesion: 0.08
Nodes (10): retirementAction, inspectDashboard(), enqueueDashboardRetirement(), Intent, original(), retireDashboard(), coordination(), Coordinator (+2 more)

### Community 126 - "offices.ts"
Cohesion: 0.16
Nodes (15): writerRefused(), writerSuccessor(), admitImprovement(), improvementEligible(), improvementManifest(), improvementMarker(), improvementProvider(), linkedRepairGap() (+7 more)

### Community 127 - "identity-runtime.ts"
Cohesion: 0.07
Nodes (38): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+30 more)

### Community 128 - "bare-value.ts"
Cohesion: 0.14
Nodes (26): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+18 more)

### Community 129 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (38): AzureBuild, ROLE_NAMES, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+30 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - ".emit"
Cohesion: 0.11
Nodes (28): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), configureNotices(), Identity, NoticeSettings, noticeState() (+20 more)

### Community 132 - "digest"
Cohesion: 0.09
Nodes (42): readBoundRecovery(), readBoundResult(), accounting, DeliverySubject, nonDelivery, originalReads, adoptAttributedWriter(), Ownership (+34 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "remove-candidate.ts"
Cohesion: 0.13
Nodes (26): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+18 more)

### Community 137 - "sign-in-unpark.ts"
Cohesion: 0.17
Nodes (19): environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), MAX_SIGN_IN_UNPARKS, waitingStep(), BrowserPage, browserPages() (+11 more)

### Community 138 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (29): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+21 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - "checkpoint-completion.ts"
Cohesion: 0.18
Nodes (12): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks (+4 more)

### Community 141 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 142 - "local-config.ts"
Cohesion: 0.14
Nodes (25): assertFeaturePlanningConfig(), goalEvidencePath(), assertUniqueProjectKeys(), Entry, LocalBindings, localBindings(), BindingBlocks, parseBindingBlocks() (+17 more)

### Community 143 - "intent.ts"
Cohesion: 0.13
Nodes (21): assertOwnership(), decideImplementation(), ImplementationDecision, OwnershipRead, consumeQAPlanRetry(), Decision, requestQAPlanRetry(), readHistoryScope() (+13 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 145 - "goal-reporting.ts"
Cohesion: 0.14
Nodes (25): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+17 more)

### Community 146 - "investigations/ledger.ts"
Cohesion: 0.16
Nodes (20): acceptedCompletionResolution(), investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUps(), interruptedQARerunResolution(), investigationResolution(), syncInvestigations() (+12 more)

### Community 147 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (35): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), BRAIN_SCOPE (+27 more)

### Community 148 - "reconcileGitHubWrite"
Cohesion: 0.11
Nodes (30): harnessMergeAttempted(), mergeEffects(), officeMerge(), officeMergeProvenance(), GitHubOperations, githubIdentity(), discoveredAuthor(), discoveryAuthors() (+22 more)

### Community 149 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 150 - "state-parts.ts"
Cohesion: 0.13
Nodes (16): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+8 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "build-overseer-launcher.mjs"
Cohesion: 0.16
Nodes (12): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT (+4 more)

### Community 155 - "readBoundedNoFollowSync"
Cohesion: 0.14
Nodes (18): captureRecipient(), maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed, archiveBinding (+10 more)

### Community 156 - "assignments.ts"
Cohesion: 0.08
Nodes (29): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+21 more)

### Community 157 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 158 - "marker-interruption.ts"
Cohesion: 0.16
Nodes (23): assertMappedCheckout(), attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+15 more)

### Community 159 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (29): jiraRecord(), assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+21 more)

### Community 160 - "launcher-state.mjs"
Cohesion: 0.24
Nodes (22): RFC-9562, boundedString(), exactKeys(), isCount(), isDigest(), isIso(), isRfcUuid(), isSha() (+14 more)

### Community 161 - "packet-image.ts"
Cohesion: 0.25
Nodes (12): ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntryName, PacketImage, packetImage(), PacketImageError (+4 more)

### Community 162 - "indeterminate"
Cohesion: 0.13
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 163 - "process-group.mjs"
Cohesion: 0.30
Nodes (20): dispatch(), reportedOutcome(), stopOrWait(), bounded(), validPgid(), attemptRecord(), completeRecord(), settle() (+12 more)

### Community 164 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 165 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 166 - "Refused"
Cohesion: 0.13
Nodes (6): DataPack, newc_index(), TreeSources, scratch_run_id(), take_scratch(), Refused

### Community 167 - "store.ts"
Cohesion: 0.06
Nodes (75): file, folder, logs, root, interruptedImplementation(), MISSING_SAVED_PLAN, ctoInputIdentityMatches(), ctoInputRecovered() (+67 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.29
Nodes (3): _gunzip(), kernel_image(), KernelImageError

### Community 170 - "return-marked-candidate.ts"
Cohesion: 0.18
Nodes (20): Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), MarkerObservation, originalGit() (+12 more)

### Community 171 - "reader_result.py"
Cohesion: 0.15
Nodes (10): collect(), claude_verdict(), codex_verdict(), envelope(), frame(), _no_constant(), read_bounded(), stream_events() (+2 more)

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "interrupted-work-recovery.ts"
Cohesion: 0.28
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 174 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 175 - "features/commands.ts"
Cohesion: 0.17
Nodes (24): commandFeature(), reviewQuestions(), FeatureCommandSchema, automaticIntakeWait(), assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions() (+16 more)

### Community 176 - "maintenance/maintenance.ts"
Cohesion: 0.11
Nodes (22): maintenancePolicies(), captureLearning(), recordLearningOpportunity(), captureMaintenanceStep(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), easternDate() (+14 more)

### Community 177 - "marker-correction-task.ts"
Cohesion: 0.16
Nodes (19): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), retain() (+11 more)

### Community 178 - "assess.ts"
Cohesion: 0.08
Nodes (40): nextAttemptAt(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+32 more)

### Community 179 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 180 - "metadata-park-words.ts"
Cohesion: 0.20
Nodes (16): parksInJira(), OUTCOME, qaComment(), remote(), STAGE, plainWords(), tidy(), field() (+8 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "redactEvidence"
Cohesion: 0.11
Nodes (32): sourceVersions(), eventId(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactEvidence(), redactUnquoted() (+24 more)

### Community 183 - "currentAssignment"
Cohesion: 0.06
Nodes (66): currentBoundWorker(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), acceptStageResult() (+58 more)

### Community 184 - "launch.mjs"
Cohesion: 0.11
Nodes (45): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+37 more)

### Community 185 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 186 - "run.ts"
Cohesion: 0.14
Nodes (21): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_FIX_PROMPT, OfficeFixResult (+13 more)

### Community 187 - "validate-stage.ts"
Cohesion: 0.17
Nodes (16): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+8 more)

### Community 188 - "marker-correction.ts"
Cohesion: 0.22
Nodes (15): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), CorrectionInput (+7 more)

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "ref_zod"
Cohesion: 0.16
Nodes (15): ActiveRelease, readActiveRelease(), BackupEntry, BackupInput, BackupInventory, backupStores(), INVENTORY_FILE, schemaOf() (+7 more)

### Community 192 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 196 - "conversations/slack.ts"
Cohesion: 0.16
Nodes (13): channelNoticeAuthorized(), MergeNotifications, reconcileNoticeConfirmations(), comparableSlackText(), labelIsUrl(), settleRequestedSlackReplacement(), SlackMessages, SlackRequestSchema (+5 more)

### Community 197 - "projects.ts"
Cohesion: 0.15
Nodes (13): CEC, file, project, root, ProjectInput, explicitBindings(), configuredProjects(), explicitBindingInputs() (+5 more)

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 199 - "original-git.ts"
Cohesion: 0.32
Nodes (15): ClassifyInput, hasCommit(), isSha(), Options, shallowBoundaries(), unreadable(), walkCommits(), WalkedCommit (+7 more)

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 201 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "diagnostic-snapshot.ts"
Cohesion: 0.34
Nodes (8): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itAgent(), itDiagnostics(), followUpStatus(), outstandingFollowUps(), currentServices()

### Community 204 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 205 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 206 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 207 - "mailbox.ts"
Cohesion: 0.24
Nodes (10): enumerateIntakeList(), inPickupOrder(), text(), checkMail(), drainMail(), requestMail(), MISSING_INTAKE, reconcileMailbox() (+2 more)

### Community 208 - "release-marker-stop.ts"
Cohesion: 0.24
Nodes (9): Classification, MarkerInspection, MarkerRefsMoved, ReleaseMarkerRefusal, releaseMarkerStop(), short(), wording(), ReleaseMarkerCommit (+1 more)

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 210 - "DailyCTO.tsx"
Cohesion: 0.32
Nodes (8): CTOReview(), goalState, DailyCTO(), reportDate(), reviewStatus, InlineText(), reviewExcerpt(), ReviewText()

### Community 211 - "record-push.ts"
Cohesion: 0.20
Nodes (16): forwardUpdate(), pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection() (+8 more)

### Community 213 - "merge-summary.ts"
Cohesion: 0.36
Nodes (7): clamp(), LIMITS, MergedPR, plainSlackText(), section(), shippedSummary(), mergeText()

### Community 214 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "helper.mjs"
Cohesion: 0.52
Nodes (6): isObject(), message(), alone(), helperMain(), send(), tail()

### Community 221 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryReport, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+6 more)

### Community 222 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 223 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 225 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 226 - "brain-maintenance.ts"
Cohesion: 0.12
Nodes (20): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+12 more)

### Community 227 - "ITFollowUps.tsx"
Cohesion: 0.67
Nodes (4): itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps()

### Community 231 - "deploy-command.ts"
Cohesion: 0.10
Nodes (42): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), deployCommand() (+34 more)

### Community 236 - "preferences-store.ts"
Cohesion: 0.12
Nodes (12): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+4 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1752 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `OfficeSnapshot`, `source-review-evidence.ts`, `processGroupAlive`, `cost-ledger.ts`, `cec.ts`, `.transaction`, `artifact`, `outbox.ts`, `decide-review.ts`, `.getEffect`, `pilot-delivery.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `superseded-wiki-pr.ts`, `assertDeliveryMayMutate`, `write-boundary.ts`, `implementation-recovery.ts`, `inspect-closed-plan.ts`, `stopped-record.ts`, `jiraBinding`, `Ticket`, `time-scope.ts`, `trial-comment.ts`, `Role`, `verifyRepairCandidate`, `slack-mapping.ts`, `blocker-followups.ts`, `worker-runtime.ts`, `requests.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `daily-cto.ts`, `observe-github-merges.ts`, `recovery/stopped-base-update.ts`, `project-bindings.ts`, `run-accounting.ts`, `shared.ts`, `EffectIntent`, `contracts/stale-state.ts`, `sanitize`, `route-activation.ts`, `agents.ts`, `index.ts`, `incidents.ts`, `time-ledger.ts`, `features.ts`, `GitHubDelivery`, `accessibility-sources.ts`, `record-trigger.ts`, `assignment-poll.ts`, `jira-time.ts`, `MaintenanceRun`, `jira-attempts.ts`, `provider-observation.ts`, `api-routes.ts`, `authorize.ts`, `it-specialist.ts`, `pr-observation-graphql.ts`, `Offices`, `goal-reviews.ts`, `copy.ts`, `session-bridge.ts`, `scheduled-work.ts`, `knowledge.ts`, `lesson-selection.ts`, `offices.ts`, `identity-runtime.ts`, `.emit`, `digest`, `remove-candidate.ts`, `sign-in-unpark.ts`, `controller-runtime.ts`, `checkpoint-completion.ts`, `intent.ts`, `goal-reporting.ts`, `investigations/ledger.ts`, `weekly-rollup.ts`, `reconcileGitHubWrite`, `state-parts.ts`, `assignments.ts`, `marker-interruption.ts`, `ticket-evidence.ts`, `indeterminate`, `continue-access-only-plan.ts`, `store.ts`, `return-marked-candidate.ts`, `interrupted-work-recovery.ts`, `follow-production.ts`, `features/commands.ts`, `maintenance/maintenance.ts`, `marker-correction-task.ts`, `assess.ts`, `redactEvidence`, `currentAssignment`, `run.ts`, `validate-stage.ts`, `conversations/slack.ts`, `original-git.ts`, `diagnostic-snapshot.ts`, `record-push.ts`, `brain-maintenance.ts`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `OfficeSnapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.059125085440874914 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `source-review-evidence.ts`, `processGroupAlive`, `.emit`, `cost-ledger.ts`, `.transaction`, `remove-candidate.ts`, `outbox.ts`, `controller-runtime.ts`, `checkpoint-completion.ts`, `.getEffect`, `pilot-delivery.ts`, `digest`, `reconcileGitHubWrite`, `weekly-rollup.ts`, `superseded-wiki-pr.ts`, `json`, `implementation-recovery.ts`, `assignments.ts`, `readBoundedNoFollowSync`, `inspect-closed-plan.ts`, `ticket-evidence.ts`, `incidents/routes.ts`, `jiraBinding`, `Ticket`, `continue-access-only-plan.ts`, `sandbox-qualification.ts`, `store.ts`, `trial-comment.ts`, `verifyRepairCandidate`, `worker-runtime.ts`, `requests.ts`, `maintenance/maintenance.ts`, `redactEvidence`, `currentAssignment`, `project-bindings.ts`, `SourceScanArchive`, `validate-stage.ts`, `marker-correction.ts`, `shared.ts`, `EffectIntent`, `agents.ts`, `original-git.ts`, `index.ts`, `time-ledger.ts`, `accessibility-sources.ts`, `record-push.ts`, `assignment-poll.ts`, `release-identity.ts`, `jira-time.ts`, `MaintenanceRun`, `deploy-plan.ts`, `jira-attempts.ts`, `provider-observation.ts`, `salvage-worktree.ts`, `api-routes.ts`, `command-registry.ts`, `brain-maintenance.ts`, `authorize.ts`, `deploy-command.ts`, `service-health.ts`, `call-scope.ts`, `copy.ts`, `session-bridge.ts`, `offices.ts`, `identity-runtime.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `source-review-evidence.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0777323202805377 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `processGroupAlive`, `digest`, `cx`, `remove-candidate.ts`, `sign-in-unpark.ts`, `outbox.ts`, `artifact`, `decide-review.ts`, `.getEffect`, `index.tsx`, `goal-reporting.ts`, `pilot-delivery.ts`, `digest`, `reconcileGitHubWrite`, `ref_node_crypto`, `superseded-wiki-pr.ts`, `assertDeliveryMayMutate`, `implementation-recovery.ts`, `outbox.ts`, `marker-interruption.ts`, `stopped-record.ts`, `store.ts`, `trial-comment.ts`, `Role`, `verifyRepairCandidate`, `return-marked-candidate.ts`, `interrupted-work-recovery.ts`, `worker-runtime.ts`, `requests.ts`, `marker-correction-task.ts`, `assess.ts`, `App.tsx`, `observe-github-merges.ts`, `currentAssignment`, `recovery/stopped-base-update.ts`, `validate-stage.ts`, `marker-correction.ts`, `GitHubDelivery`, `release-marker-stop.ts`, `record-trigger.ts`, `record-push.ts`, `assignment-poll.ts`, `it-specialist.ts`, `call-scope.ts`, `scheduled-work.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `processGroupAlive` be split into smaller, more focused modules?**
  _Cohesion score 0.1251778093883357 - nodes in this community are weakly interconnected._