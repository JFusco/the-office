# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2074 files · ~950,252 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11594 nodes · 55070 edges · 227 communities (215 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1656 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `728b1fc7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- shared.ts
- project-graphql.ts
- officeTime
- request.ts
- TicketJob
- trial-proof.ts
- repair.ts
- index.tsx
- run-retrospective.ts
- stopped-card/reconcile.ts
- delivery-retry.ts
- features/commands.ts
- jira-reads.ts
- App.tsx
- Ticket
- conversations/conversations.ts
- MaintenanceRun
- decide-review.ts
- vendor-issue.ts
- retrospective-facts.ts
- repair-activation.ts
- blocker-followups.ts
- index.ts
- linked-pickup.ts
- http/commands.ts
- conversations/slack.ts
- github-delivery.ts
- .transaction
- failed-native-archive.ts
- work.ts
- holdReason
- read-inventory.ts
- deploy.ts
- dependencies.ts
- admit-improvement.ts
- offices.ts
- command.ts
- agents.ts
- ref_node_sqlite
- publication-identity.ts
- ticket-stage-runner.ts
- sign-in-unpark.ts
- state-parts.ts
- incidents.ts
- stopped-record.ts
- outbox.ts
- requireProof
- process.ts
- Offices
- brain/brain-maintenance.ts
- stale-base-update.ts
- queue-repairs.ts
- read-only-stop.ts
- write-boundary.ts
- pr-observation-graphql.ts
- vendor-readback-action.ts
- covered-alert/observe.ts
- source-scan-archive.ts
- marker-correction.ts
- knowledge.ts
- repair-session.ts
- board-recovery-draft.ts
- Inspector.tsx
- effect.ts
- trial-pr-edit.ts
- .getEffect
- OfficeScene.tsx
- quota-writer-attribution.ts
- run.ts
- features.ts
- daily-cto.ts
- engine.ts
- hours-history.ts
- handoff-admission.ts
- security.ts
- qa/assignment.ts
- pre-tool-command-inventory.ts
- activeEffectId
- accessibility-sources.ts
- indeterminate
- owner-merged-stopped.ts
- remove-candidate.ts
- lifecycle/contract.ts
- run-accounting.ts
- recover-source-scan.ts
- original-git.ts
- timed-statements.ts
- call-outcome.ts
- Outbox.tsx
- ref_zod
- azure.ts
- repair-session-receipt.ts
- scheduled-captures.ts
- service-health.ts
- source-review-evidence.ts
- QuestionStepper.tsx
- stage-result-schema.ts
- cost-ledger.ts
- telemetry.ts
- recorded-gh-command.ts
- FeatureWorkflow
- pr-observation-graphql.ts
- recovery-route.ts
- workflow-log/capture.ts
- observe-metadata-patch.ts
- observe-github-merges.ts
- call-scope.ts
- refresh-issue-state.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- snapshot-stores.ts
- .save
- controller-runtime.ts
- action-facts.ts
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- useLiveTiming.ts
- planning-recovery.ts
- vendor-issue-operator.ts
- publish-refresh.cjs
- recovery-read-scope.ts
- provider-observation.ts
- intent.ts
- audit.ts
- spawn-command.ts
- GitHubDelivery
- projects.ts
- operator-restart.ts
- incidents/routes.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- writer-admission.ts
- weekly-rollup.ts
- CommandRegistry
- it-request.ts
- readiness/failed-check-diagnosis.ts
- currentAssignment
- RecoveryReadEvidence
- useOfficePreferences.ts
- TelemetryPanel.tsx
- ticket-evidence.ts
- deliveryInputSha256
- cms-handoff/capture.ts
- recover-read-only.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- .emit
- reuse-quality.mjs
- claude-session-inventory.ts
- time-ledger.ts
- Execute
- Store
- worker-runtime.ts
- auto-adopt.ts
- follow-operations.ts
- reconcile-merges.cjs
- coordination.ts
- scan.ts
- poll-timings.ts
- normalize-question.ts
- on-merge-sync.cjs
- it-specialist.ts
- cms-handoff/ledger.ts
- repair-routes.ts
- GitHubOperations
- local-history.ts
- wiki-check.ts
- control-store.ts
- inspect.ts
- pre-push-boundary.ts
- codex-rollout.ts
- OfficeConfigView.tsx
- candidate-workspace.ts
- telemetry/report.ts
- validate_pr_body.cjs
- sanitize
- time-scope.ts
- release-marker-policy.ts
- windowFor
- detail-html.cjs
- compare-handoffs.ts
- executable-acl.ts
- serve-graph.cjs
- scheduler.ts
- DeploymentFence
- excerpts.ts
- validate_wiki_pr_body.cjs
- unit-test-scope.mjs
- SessionBridge
- session-snapshot-cleanup.ts
- restoreInPlace
- candidate-sandbox.ts
- captureWorkflowLog
- ProjectProgress
- settle-card-adds.ts
- live-reach.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- MapView.tsx
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- schema-refusal.ts
- jira-stage.ts
- jiraBinding
- wait-idle.ts
- restart-writer.ts
- enrollment-gate.ts
- JiraWorklogTransport
- evidence-text.ts
- packed-consumer-pnpm.ts
- backlog-promotion.ts
- ref_node_path

## God Nodes (most connected - your core abstractions)
1. `Store` - 811 edges
2. `TicketJob` - 457 edges
3. `digest()` - 403 edges
4. `GitHubDelivery` - 247 edges
5. `command()` - 246 edges
6. `holdReason()` - 203 edges
7. `currentAssignment()` - 190 edges
8. `workKey()` - 179 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 155 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `chatRecords()` --indirect_call--> `lessonKey()`  [INFERRED]
  server/knowledge/chat-records.ts → src/knowledge/lesson-groups.ts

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
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`

## Communities (227 total, 12 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (44): dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership() (+36 more)

### Community 1 - "shared.ts"
Cohesion: 0.05
Nodes (81): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, fields, PreferencesPatch, soundFields, StoredBody (+73 more)

### Community 2 - "project-graphql.ts"
Cohesion: 0.08
Nodes (71): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+63 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (127): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+119 more)

### Community 4 - "request.ts"
Cohesion: 0.08
Nodes (57): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), admittedOwners(), REBASE, rebaseArgs() (+49 more)

### Community 5 - "TicketJob"
Cohesion: 0.04
Nodes (167): pendingQuotaWriter(), assertOriginal(), assess(), assessDeliveryEligibility(), DeliveryAuthorityInput, gateRegisteredDelivery(), resolveDeliveryWork(), retryRead() (+159 more)

### Community 6 - "trial-proof.ts"
Cohesion: 0.12
Nodes (41): InstallationTokens, canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify() (+33 more)

### Community 7 - "repair.ts"
Cohesion: 0.07
Nodes (66): Checks, ChecksForHead, labels, Observation, terminal, jobTimes(), JobTimes, event() (+58 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (102): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply() (+94 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (113): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), recordLearningOpportunity() (+105 more)

### Community 10 - "stopped-card/reconcile.ts"
Cohesion: 0.08
Nodes (58): unreplayableQuotaWriter(), hasLaneEffect(), readBackLegacyLane(), Route, deliveryAdmission(), field(), FIELDS, MetadataField (+50 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (47): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+39 more)

### Community 12 - "features/commands.ts"
Cohesion: 0.21
Nodes (29): commandFeature(), reviewQuestions(), automaticIntakeWait(), draftAccessWait(), draftCaptureRetryOption(), draftScopeWait(), failedDraftCapture(), PRIVATE_DRAFT_READY (+21 more)

### Community 13 - "jira-reads.ts"
Cohesion: 0.11
Nodes (32): intakeMembership(), jiraReadbackPrompt(), jiraTransitionPrompt(), plainResume(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), rerunsInterruptedQA() (+24 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (63): activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf(), LessonReviewAction (+55 more)

### Community 15 - "Ticket"
Cohesion: 0.19
Nodes (16): heldApproachLevels(), LEVELS, carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped (+8 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (36): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+28 more)

### Community 17 - "MaintenanceRun"
Cohesion: 0.07
Nodes (49): harperReviewed(), maintenanceAction(), BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner() (+41 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (105): writerOutbox(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, JiraQueueProgress (+97 more)

### Community 19 - "vendor-issue.ts"
Cohesion: 0.07
Nodes (26): FeaturePublisher, PublicationReceipt, GitHubIssuePublisher, hasIssueBody(), number(), same(), contentSchema(), JiraIssuePublisher (+18 more)

### Community 20 - "retrospective-facts.ts"
Cohesion: 0.04
Nodes (61): knowledgeActivity(), assignmentKnowledge(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap() (+53 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (78): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+70 more)

### Community 22 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (50): vendorReadbackConversationHistory(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+42 more)

### Community 23 - "index.ts"
Cohesion: 0.05
Nodes (65): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+57 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (88): deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext, IntakeRequest (+80 more)

### Community 25 - "http/commands.ts"
Cohesion: 0.20
Nodes (19): configureNotices(), noticeState(), retryRecipientLookup(), requeueWaitedImplement(), configureKnowledge(), declineLessonIssue(), reactivateLesson(), retireLesson() (+11 more)

### Community 26 - "conversations/slack.ts"
Cohesion: 0.11
Nodes (13): ConversationResultSchema, comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackResultSchema, SlackVerificationSchema (+5 more)

### Community 27 - "github-delivery.ts"
Cohesion: 0.03
Nodes (153): BasePreflightBoardRetry, currentBoundWorker(), scratchInstructions(), AlertContext, findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+145 more)

### Community 28 - ".transaction"
Cohesion: 0.11
Nodes (42): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), helperTelemetry(), planningContext(), DELAYS (+34 more)

### Community 29 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (33): dailyCheckpointRoute(), Project, projectById(), completedClaim(), FailedNativeOwnership, inventory(), requireArchive(), SessionOwnership (+25 more)

### Community 30 - "work.ts"
Cohesion: 0.04
Nodes (63): summary, boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof() (+55 more)

### Community 31 - "holdReason"
Cohesion: 0.03
Nodes (233): recoverCTOInput(), recoverCompletedQuota(), recordJobApproach(), observePrerequisites(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+225 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (52): [cmd,...rawArgs], AppTrialCommandIO, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document (+44 more)

### Community 33 - "deploy.ts"
Cohesion: 0.08
Nodes (73): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, controllerStartFailure(), abandon(), advance(), DeployContext (+65 more)

### Community 34 - "dependencies.ts"
Cohesion: 0.09
Nodes (70): coveredAuthority(), compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites(), live(), retirementHold() (+62 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (80): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+72 more)

### Community 36 - "offices.ts"
Cohesion: 0.06
Nodes (79): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), coverageGuidance(), coverageInputs() (+71 more)

### Community 37 - "command.ts"
Cohesion: 0.08
Nodes (46): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, Drive, driveOffice(), path() (+38 more)

### Community 38 - "agents.ts"
Cohesion: 0.08
Nodes (38): followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT (+30 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (57): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+49 more)

### Community 40 - "publication-identity.ts"
Cohesion: 0.09
Nodes (25): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+17 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (67): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+59 more)

### Community 42 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (18): MAX_SIGN_IN_UNPARKS, waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 43 - "state-parts.ts"
Cohesion: 0.12
Nodes (19): redactedText(), APPENDED_TABLE, comparableRow(), START_EVENT_KINDS, START_STATE_SHAPES, withoutStartValue(), withoutStartValues(), LARGE_KEY_CHARS (+11 more)

### Community 44 - "incidents.ts"
Cohesion: 0.07
Nodes (49): attributedRecords(), foldsItsRun(), ObservedIncident, ObservedSubject, digest(), incidentId(), FLAGS, incidentCommand() (+41 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.06
Nodes (71): capabilityBlockedReviews(), latestReviews(), WriterEvidence, boundedEvidence(), groupCandidates(), expectedWait(), StopFacts, fingerprint() (+63 more)

### Community 46 - "outbox.ts"
Cohesion: 0.09
Nodes (37): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+29 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (80): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, OPERATOR_LOGIN, OFFICE_REPOSITORY (+72 more)

### Community 48 - "process.ts"
Cohesion: 0.06
Nodes (43): [id, job, ...extra], project, credentialOptions(), displayDescendant(), inHistoryOf(), FixIdentity, onMain(), PULL (+35 more)

### Community 49 - "Offices"
Cohesion: 0.10
Nodes (9): QuestionNotifications, GitHubCalls, connectInitiative(), employeeDecisionCount(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart() (+1 more)

### Community 50 - "brain/brain-maintenance.ts"
Cohesion: 0.11
Nodes (22): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+14 more)

### Community 51 - "stale-base-update.ts"
Cohesion: 0.15
Nodes (31): assertQuotaEffectsSettled(), retiredStageClaim(), Pull, verifyConflictTarget(), readStaleCandidate(), resumeStaleBaseUpdate(), salvageRef(), verifyLocalBase() (+23 more)

### Community 52 - "queue-repairs.ts"
Cohesion: 0.08
Nodes (48): Execute, installDependencies(), major(), removeAdoptedClone(), namedRepairIds(), withHarnessWork(), Check, harnessChecks() (+40 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (34): nextAttemptAt(), consecutiveReadOnlyStops(), localReadContractStop(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopBlocker(), readOnlyStopReason() (+26 more)

### Community 54 - "write-boundary.ts"
Cohesion: 0.07
Nodes (47): Write, AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), checkpointPublisher(), appCredential(), WriteCredential (+39 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "vendor-readback-action.ts"
Cohesion: 0.15
Nodes (19): ActionState, vendorReadbackRoute(), contractCli(), Category, enabled(), Provider, sha(), workerContract() (+11 more)

### Community 57 - "covered-alert/observe.ts"
Cohesion: 0.07
Nodes (63): matchesCoveredCloseIntent(), coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), observeOriginal(), assertOriginalClaims(), ClaimStore (+55 more)

### Community 58 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (24): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+16 more)

### Community 59 - "marker-correction.ts"
Cohesion: 0.07
Nodes (60): CheckoutMismatch, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+52 more)

### Community 60 - "knowledge.ts"
Cohesion: 0.05
Nodes (99): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+91 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.10
Nodes (35): reviewTask(), repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification (+27 more)

### Community 62 - "board-recovery-draft.ts"
Cohesion: 0.12
Nodes (26): NOT_AT_TARGET, CARD_STATUS_QUERY, readBackSavedDraftUpdates(), harnessStageResult(), receipt(), publicationClosingQuery, publishedClosingIssues(), BoardRecoveryConflict (+18 more)

### Community 63 - "Inspector.tsx"
Cohesion: 0.18
Nodes (21): createConversationDrafts(), DrawerHeading(), DrawerNavigation, DrawerPage(), breadcrumb(), DrawerEntry, drawerPageState(), DrawerPath (+13 more)

### Community 64 - "effect.ts"
Cohesion: 0.06
Nodes (94): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+86 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.06
Nodes (86): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), PIN_COURIER_PR_QUERY, QualifyEntry (+78 more)

### Community 66 - ".getEffect"
Cohesion: 0.07
Nodes (74): settleNotLanded(), rejectStalePromotions(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+66 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (65): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+57 more)

### Community 68 - "quota-writer-attribution.ts"
Cohesion: 0.23
Nodes (14): codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+6 more)

### Community 69 - "run.ts"
Cohesion: 0.14
Nodes (23): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, OFFICE_FIX_PROMPT, OfficeFixResult (+15 more)

### Community 70 - "features.ts"
Cohesion: 0.06
Nodes (65): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+57 more)

### Community 71 - "daily-cto.ts"
Cohesion: 0.05
Nodes (55): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts (+47 more)

### Community 72 - "engine.ts"
Cohesion: 0.05
Nodes (35): disqualifiedPlacements, initialBacklogStatus(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project (+27 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.13
Nodes (33): ticketNumber(), approval, binding, commit, entry, hash, HoursReport, hoursReports (+25 more)

### Community 74 - "handoff-admission.ts"
Cohesion: 0.10
Nodes (43): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), actionKey() (+35 more)

### Community 75 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 76 - "qa/assignment.ts"
Cohesion: 0.13
Nodes (26): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+18 more)

### Community 77 - "pre-tool-command-inventory.ts"
Cohesion: 0.24
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 78 - "activeEffectId"
Cohesion: 0.08
Nodes (75): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+67 more)

### Community 79 - "accessibility-sources.ts"
Cohesion: 0.09
Nodes (40): observeSourceComparison(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), closingPull(), Finding, findingFields (+32 more)

### Community 80 - "indeterminate"
Cohesion: 0.09
Nodes (42): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), assertSingleRoot() (+34 more)

### Community 81 - "owner-merged-stopped.ts"
Cohesion: 0.16
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 82 - "remove-candidate.ts"
Cohesion: 0.07
Nodes (54): initialBacklog(), initialManualStart(), recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+46 more)

### Community 83 - "lifecycle/contract.ts"
Cohesion: 0.29
Nodes (10): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+2 more)

### Community 84 - "run-accounting.ts"
Cohesion: 0.15
Nodes (22): BoundedRead, readBoundedNoFollow(), backfillClaudeCost(), CompletionReader, HELPER_STDOUT_MAX_BYTES, helperAccounting(), recordQuotaWriterSettings(), claudeAccounting() (+14 more)

### Community 85 - "recover-source-scan.ts"
Cohesion: 0.12
Nodes (25): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, digest() (+17 more)

### Community 86 - "original-git.ts"
Cohesion: 0.13
Nodes (39): Classification, classifyMarkedCommits(), fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+31 more)

### Community 87 - "timed-statements.ts"
Cohesion: 0.12
Nodes (18): DelayHistogram, LOOP_SAMPLE_MS, loopDelay(), LoopDelayReport, StoreTiming, StoreTimings, storeTimings(), NAMED (+10 more)

### Community 88 - "call-outcome.ts"
Cohesion: 0.10
Nodes (27): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+19 more)

### Community 89 - "Outbox.tsx"
Cohesion: 0.08
Nodes (27): OwnerStepItem, knowledgeOutbox(), OwnerSteps, checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek() (+19 more)

### Community 90 - "ref_zod"
Cohesion: 0.06
Nodes (76): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates() (+68 more)

### Community 91 - "azure.ts"
Cohesion: 0.12
Nodes (30): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+22 more)

### Community 92 - "repair-session-receipt.ts"
Cohesion: 0.35
Nodes (6): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), ClaudeStream

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (57): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+49 more)

### Community 94 - "service-health.ts"
Cohesion: 0.08
Nodes (33): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+25 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (63): baseline, BaselineClaim, checkSourceComparison(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+55 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 97 - "stage-result-schema.ts"
Cohesion: 0.08
Nodes (23): ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, ReleaseWaitSchema, citationFields, correctionFields (+15 more)

### Community 98 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (27): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+19 more)

### Community 99 - "telemetry.ts"
Cohesion: 0.09
Nodes (28): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+20 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (55): withGitHubOperation(), responseBody(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives() (+47 more)

### Community 103 - "recovery-route.ts"
Cohesion: 0.05
Nodes (96): parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), planningOwner(), investigatedRecord(), referInvestigation(), withoutProviderOccurrence(), actions (+88 more)

### Community 104 - "workflow-log/capture.ts"
Cohesion: 0.15
Nodes (16): supportedGh, FileIdentity, UnsafeLogDirectory, file, hash, LogReceipt, number, ownerSchema (+8 more)

### Community 105 - "observe-metadata-patch.ts"
Cohesion: 0.19
Nodes (18): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+10 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.07
Nodes (37): bindGitHubRunner(), boundGitHubRunner(), currentGitHubOperation(), githubCli(), Runner, scopes, STAGES, graphqlFamily() (+29 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.08
Nodes (51): health(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+43 more)

### Community 110 - "common.cjs"
Cohesion: 0.18
Nodes (21): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+13 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.20
Nodes (21): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), comparableOrder(), startEvent() (+13 more)

### Community 113 - ".save"
Cohesion: 0.08
Nodes (33): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+25 more)

### Community 114 - "controller-runtime.ts"
Cohesion: 0.12
Nodes (17): projectData(), StoreDatabase, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option(), realMachine() (+9 more)

### Community 115 - "action-facts.ts"
Cohesion: 0.05
Nodes (71): ActionFact, ActionFactSchema, actionFacts(), ActionStores, currentContract(), Finding, finding(), readback (+63 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.12
Nodes (35): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+27 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.11
Nodes (40): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+32 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (25): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, InventoryScan, LiveSession (+17 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "useLiveTiming.ts"
Cohesion: 0.18
Nodes (17): args, build, buildDisplay, confirmed, AzureBuild, lastWall, sample(), subscribe() (+9 more)

### Community 122 - "planning-recovery.ts"
Cohesion: 0.21
Nodes (15): advanceRecovery(), Commit, RecoveryActions, planningHold(), Route, teachPlanning(), RecoveryCase, due() (+7 more)

### Community 123 - "vendor-issue-operator.ts"
Cohesion: 0.21
Nodes (15): hasMarker(), IncompleteIssueInventory, invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object() (+7 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (47): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, currentGitHubProject(), currentGitHubSource() (+39 more)

### Community 126 - "provider-observation.ts"
Cohesion: 0.13
Nodes (27): correlatedBuild(), followResume(), note(), reconcileAndResumeParked(), Azure, azurePipelines(), outcome(), Read (+19 more)

### Community 127 - "intent.ts"
Cohesion: 0.09
Nodes (32): ContinuationIO, continueImplementation(), nativeIO, assertOwnership(), decideImplementation(), ImplementationDecision, implementationPreview(), OwnershipRead (+24 more)

### Community 128 - "audit.ts"
Cohesion: 0.06
Nodes (60): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+52 more)

### Community 129 - "spawn-command.ts"
Cohesion: 0.22
Nodes (11): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), probeProcessGroup(), workerFailure(), MONTHS (+3 more)

### Community 130 - "GitHubDelivery"
Cohesion: 0.04
Nodes (114): queueMergeNotice(), deliveryHumanHeld(), MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure(), retirable(), retire() (+106 more)

### Community 131 - "projects.ts"
Cohesion: 0.05
Nodes (69): project, [projectId, jobId, ...extra], assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation() (+61 more)

### Community 132 - "operator-restart.ts"
Cohesion: 0.23
Nodes (13): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), Execute (+5 more)

### Community 133 - "incidents/routes.ts"
Cohesion: 0.03
Nodes (146): citationFault(), CitationSchema, SourceVersions, sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison() (+138 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): Bound, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline (+7 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (30): sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, easternDate() (+22 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "writer-admission.ts"
Cohesion: 0.12
Nodes (36): admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop() (+28 more)

### Community 142 - "weekly-rollup.ts"
Cohesion: 0.05
Nodes (53): brainMaintenance(), PUBLICATION_EVIDENCE, Origin, previewResult, PrivatePreview, suggestion, Suggestion, SuggestionSource (+45 more)

### Community 144 - "it-request.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 145 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.09
Nodes (41): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+33 more)

### Community 146 - "currentAssignment"
Cohesion: 0.03
Nodes (128): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+120 more)

### Community 148 - "useOfficePreferences.ts"
Cohesion: 0.08
Nodes (17): PreferencesRouteContext, PreferencesStore, acceptPreferences(), PreferenceCandidate, PreferenceState, strip(), UNKNOWN_PREFERENCES, PreferenceFeedback (+9 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 150 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (28): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+20 more)

### Community 151 - "deliveryInputSha256"
Cohesion: 0.05
Nodes (121): pendingQuotaBaseRecovery(), reviewedImplementer(), admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, reviewParkInstruction(), reviewParkSuperseded(), assertRecoveredImplementationApproach() (+113 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (51): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+43 more)

### Community 153 - "recover-read-only.ts"
Cohesion: 0.29
Nodes (12): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+4 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), walk(), association(), auditedDigests() (+16 more)

### Community 157 - ".emit"
Cohesion: 0.05
Nodes (87): currentOutbox(), requeueSpentPreflight(), Execute, cleanupDeliveryScratch(), originalWriterPull(), pendingCoveredBinding(), protectedAlertOriginal(), recognized (+79 more)

### Community 158 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "time-ledger.ts"
Cohesion: 0.18
Nodes (16): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, missedSinceVerified(), readBackTime() (+8 more)

### Community 161 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 162 - "Store"
Cohesion: 0.05
Nodes (38): ConversationRetry, reconcileConversation(), accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), readerStage (+30 more)

### Community 163 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (81): itChatPrompt(), candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened() (+73 more)

### Community 164 - "auto-adopt.ts"
Cohesion: 0.27
Nodes (10): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, projectSettingsSummary() (+2 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.04
Nodes (125): displayBinding(), displayBySubject(), displaySpecs, displayEnabled(), parseUniqueJson(), regression(), authorizeRepair(), Check (+117 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "coordination.ts"
Cohesion: 0.06
Nodes (34): reconcileNoticeConfirmations(), savePickup(), admitQueuedReview(), dependencyCompletionKey(), withGitHubSource(), BrainFollowup, Result, repairInPickupLane() (+26 more)

### Community 168 - "scan.ts"
Cohesion: 0.33
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "normalize-question.ts"
Cohesion: 0.27
Nodes (10): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId() (+2 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 172 - "it-specialist.ts"
Cohesion: 0.13
Nodes (21): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery() (+13 more)

### Community 173 - "cms-handoff/ledger.ts"
Cohesion: 0.08
Nodes (43): cmsCaptureContext(), CmsCaptureRefusal, proofStage(), verifyCmsCapture(), verifyResponse(), cmsHandoffCommand(), captureEvidence, cmsHandoffHistory() (+35 more)

### Community 174 - "repair-routes.ts"
Cohesion: 0.11
Nodes (23): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), effort (+15 more)

### Community 175 - "GitHubOperations"
Cohesion: 0.38
Nodes (4): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint()

### Community 176 - "local-history.ts"
Cohesion: 0.13
Nodes (21): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+13 more)

### Community 177 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 178 - "control-store.ts"
Cohesion: 0.26
Nodes (6): DATA, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache()

### Community 179 - "inspect.ts"
Cohesion: 0.27
Nodes (8): checkPrivateLogFile(), sameFile(), inspectWorkflowLog(), readPrivateFile(), sameIdentity(), BinaryFileIdentity, ObserveBinaryWrite, WriteObservation

### Community 180 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 181 - "codex-rollout.ts"
Cohesion: 0.29
Nodes (9): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+1 more)

### Community 182 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 183 - "candidate-workspace.ts"
Cohesion: 0.18
Nodes (19): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+11 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.11
Nodes (26): Attempt, JiraWorklogExpected, Ledger, Read, Readback, READBACK_INTERVAL_MS, SETTLE_MS, ConfirmedSegment (+18 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "sanitize"
Cohesion: 0.07
Nodes (86): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+78 more)

### Community 187 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 192 - "executable-acl.ts"
Cohesion: 0.31
Nodes (7): logDestination(), directories(), aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants(), Inode, reader

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.15
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 195 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 196 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 199 - "SessionBridge"
Cohesion: 0.20
Nodes (8): scanSessions(), SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 202 - "candidate-sandbox.ts"
Cohesion: 0.35
Nodes (9): assertionReport(), regression(), verifyCandidate(), ancestors(), candidateCheck(), literal(), testArgs(), Tool (+1 more)

### Community 203 - "captureWorkflowLog"
Cohesion: 0.46
Nodes (7): captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image(), ProfileGap

### Community 205 - "settle-card-adds.ts"
Cohesion: 0.47
Nodes (5): CARD_ADD_RETRY_MS, cardAdd(), finishedOwner(), lastRead, settleCardAdds()

### Community 206 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "MapView.tsx"
Cohesion: 0.03
Nodes (104): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+96 more)

### Community 216 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 217 - "jira-stage.ts"
Cohesion: 0.09
Nodes (37): HISTORY_RULE, jiraReconcilePrompt(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, historicalQAInterruptions() (+29 more)

### Community 218 - "jiraBinding"
Cohesion: 0.05
Nodes (74): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+66 more)

### Community 219 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 220 - "restart-writer.ts"
Cohesion: 0.10
Nodes (42): quotaEffects(), readQuotaEffects(), expiredRefusal(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts() (+34 more)

### Community 221 - "enrollment-gate.ts"
Cohesion: 0.20
Nodes (22): featureById(), assertEnrollable(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), publishFeature() (+14 more)

### Community 223 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 226 - "backlog-promotion.ts"
Cohesion: 0.10
Nodes (33): refreshBacklogPromotionOutbox(), BACKLOG_PROMOTION, markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, promotionBase(), PromotionBefore (+25 more)

### Community 228 - "ref_node_path"
Cohesion: 0.02
Nodes (157): qualify(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject() (+149 more)

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `project-graphql.ts`, `request.ts`, `TicketJob`, `trial-proof.ts`, `run-retrospective.ts`, `stopped-card/reconcile.ts`, `delivery-retry.ts`, `features/commands.ts`, `jira-reads.ts`, `Ticket`, `conversations/conversations.ts`, `MaintenanceRun`, `decide-review.ts`, `vendor-issue.ts`, `retrospective-facts.ts`, `repair-activation.ts`, `blocker-followups.ts`, `index.ts`, `linked-pickup.ts`, `http/commands.ts`, `conversations/slack.ts`, `github-delivery.ts`, `.transaction`, `failed-native-archive.ts`, `work.ts`, `holdReason`, `dependencies.ts`, `admit-improvement.ts`, `offices.ts`, `command.ts`, `agents.ts`, `ref_node_sqlite`, `publication-identity.ts`, `ticket-stage-runner.ts`, `sign-in-unpark.ts`, `state-parts.ts`, `stopped-record.ts`, `outbox.ts`, `requireProof`, `process.ts`, `Offices`, `brain/brain-maintenance.ts`, `stale-base-update.ts`, `queue-repairs.ts`, `read-only-stop.ts`, `write-boundary.ts`, `vendor-readback-action.ts`, `covered-alert/observe.ts`, `marker-correction.ts`, `knowledge.ts`, `board-recovery-draft.ts`, `effect.ts`, `trial-pr-edit.ts`, `.getEffect`, `run.ts`, `features.ts`, `daily-cto.ts`, `engine.ts`, `hours-history.ts`, `handoff-admission.ts`, `activeEffectId`, `accessibility-sources.ts`, `indeterminate`, `owner-merged-stopped.ts`, `remove-candidate.ts`, `run-accounting.ts`, `recover-source-scan.ts`, `original-git.ts`, `azure.ts`, `scheduled-captures.ts`, `source-review-evidence.ts`, `cost-ledger.ts`, `FeatureWorkflow`, `pr-observation-graphql.ts`, `recovery-route.ts`, `observe-metadata-patch.ts`, `observe-github-merges.ts`, `jira-time.ts`, `.save`, `controller-runtime.ts`, `action-facts.ts`, `HistoryRefusal`, `session-bridge.ts`, `planning-recovery.ts`, `provider-observation.ts`, `intent.ts`, `audit.ts`, `GitHubDelivery`, `incidents/routes.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `writer-admission.ts`, `weekly-rollup.ts`, `it-request.ts`, `currentAssignment`, `ticket-evidence.ts`, `deliveryInputSha256`, `cms-handoff/capture.ts`, `recover-read-only.ts`, `.emit`, `time-ledger.ts`, `Execute`, `worker-runtime.ts`, `auto-adopt.ts`, `follow-operations.ts`, `coordination.ts`, `scan.ts`, `it-specialist.ts`, `cms-handoff/ledger.ts`, `GitHubOperations`, `control-store.ts`, `inspect.ts`, `candidate-workspace.ts`, `telemetry/report.ts`, `sanitize`, `time-scope.ts`, `scheduler.ts`, `SessionBridge`, `ProjectProgress`, `settle-card-adds.ts`, `jira-stage.ts`, `jiraBinding`, `restart-writer.ts`, `enrollment-gate.ts`, `backlog-promotion.ts`, `ref_node_path`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07547169811320754 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `scheduled-work.ts`, `audit.ts`, `project-graphql.ts`, `GitHubDelivery`, `operator-restart.ts`, `request.ts`, `shared.ts`, `officeTime`, `index.tsx`, `run-retrospective.ts`, `stopped-card/reconcile.ts`, `delivery-retry.ts`, `writer-admission.ts`, `App.tsx`, `readiness/failed-check-diagnosis.ts`, `currentAssignment`, `decide-review.ts`, `MaintenanceRun`, `deliveryInputSha256`, `linked-pickup.ts`, `github-delivery.ts`, `.emit`, `holdReason`, `dependencies.ts`, `worker-runtime.ts`, `Store`, `agents.ts`, `coordination.ts`, `scan.ts`, `ticket-stage-runner.ts`, `sign-in-unpark.ts`, `it-specialist.ts`, `stopped-record.ts`, `outbox.ts`, `stale-base-update.ts`, `queue-repairs.ts`, `inspect.ts`, `covered-alert/observe.ts`, `sanitize`, `marker-correction.ts`, `board-recovery-draft.ts`, `effect.ts`, `scheduler.ts`, `daily-cto.ts`, `ProjectProgress`, `activeEffectId`, `owner-merged-stopped.ts`, `remove-candidate.ts`, `original-git.ts`, `restart-writer.ts`, `enrollment-gate.ts`, `backlog-promotion.ts`, `ref_node_path`, `recovery-route.ts`, `observe-github-merges.ts`, `call-scope.ts`, `HistoryRefusal`, `recovery-read-scope.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04655263621936166 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `project-graphql.ts`, `request.ts`, `TicketJob`, `trial-proof.ts`, `Ticket`, `MaintenanceRun`, `vendor-issue.ts`, `retrospective-facts.ts`, `repair-activation.ts`, `index.ts`, `http/commands.ts`, `github-delivery.ts`, `.transaction`, `failed-native-archive.ts`, `holdReason`, `deploy.ts`, `dependencies.ts`, `admit-improvement.ts`, `offices.ts`, `command.ts`, `agents.ts`, `ref_node_sqlite`, `publication-identity.ts`, `ticket-stage-runner.ts`, `requireProof`, `brain/brain-maintenance.ts`, `queue-repairs.ts`, `write-boundary.ts`, `source-scan-archive.ts`, `repair-session.ts`, `board-recovery-draft.ts`, `effect.ts`, `.getEffect`, `features.ts`, `engine.ts`, `hours-history.ts`, `pre-tool-command-inventory.ts`, `activeEffectId`, `accessibility-sources.ts`, `remove-candidate.ts`, `recover-source-scan.ts`, `original-git.ts`, `ref_zod`, `azure.ts`, `service-health.ts`, `source-review-evidence.ts`, `cost-ledger.ts`, `FeatureWorkflow`, `recovery-route.ts`, `observe-github-merges.ts`, `call-scope.ts`, `jira-time.ts`, `.save`, `controller-runtime.ts`, `session-bridge.ts`, `provider-observation.ts`, `intent.ts`, `GitHubDelivery`, `operator-restart.ts`, `incidents/routes.ts`, `maintenance/maintenance.ts`, `weekly-rollup.ts`, `CommandRegistry`, `ticket-evidence.ts`, `cms-handoff/capture.ts`, `time-ledger.ts`, `worker-runtime.ts`, `follow-operations.ts`, `coordination.ts`, `cms-handoff/ledger.ts`, `GitHubOperations`, `wiki-check.ts`, `candidate-workspace.ts`, `telemetry/report.ts`, `sanitize`, `scheduler.ts`, `SessionBridge`, `candidate-sandbox.ts`, `ProjectProgress`, `jiraBinding`, `ref_node_path`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08064516129032258 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05777932474765054 - nodes in this community are weakly interconnected._