# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2068 files · ~946,835 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11557 nodes · 54825 edges · 220 communities (212 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1655 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `299a1e20`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- shared.ts
- activeEffectId
- officeTime
- request.ts
- metadata-admission.ts
- trial-proof.ts
- repair.ts
- index.tsx
- run-retrospective.ts
- knowledge.ts
- delivery-retry.ts
- follow-deploy.ts
- OfficeProject
- App.tsx
- assignment-poll.ts
- conversations/conversations.ts
- recover-native.ts
- decide-review.ts
- EffectIntent
- retrospective-subject.ts
- repair-activation.ts
- investigations/ledger.ts
- index.ts
- backlog-promotion.ts
- http/commands.ts
- outbox.ts
- currentAssignment
- features.ts
- digest
- judge-resumes.ts
- plan-handoff.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- admit-improvement.ts
- observed.ts
- command.ts
- agents.ts
- ref_node_sqlite
- TicketJob
- ticket-stage-runner.ts
- sign-in-unpark.ts
- store-fingerprint.ts
- incidents.ts
- stopped-record.ts
- holdReason
- requireProof
- display-check.ts
- Offices
- MaintenanceRun
- scheduled-captures.ts
- excerpts.ts
- own-work.ts
- write-boundary.ts
- pr-observation-graphql.ts
- vendor-readback-action.ts
- workKey
- readBoundedNoFollowSync
- marker-correction-task.ts
- store/effects.ts
- repair-session.ts
- publish-pr.ts
- Conversation.tsx
- assertDeliveryMayMutate
- trial-pr-edit.ts
- conversations/slack.ts
- OfficeScene.tsx
- owned-artifact.ts
- MapView.tsx
- features/workflow.ts
- daily-cto.ts
- pr-observation-shape.ts
- hours-history.ts
- blocker-followups.ts
- security.ts
- stage-result-schema.ts
- pre-tool-vendor-readback.ts
- board-preflight.ts
- accessibility-sources.ts
- indeterminate
- history-archive.ts
- dependencies.ts
- process.ts
- run.ts
- recover-source-scan.ts
- original-git.ts
- state-parts.ts
- call-scope.ts
- Outbox.tsx
- deploy-command.ts
- project-bindings.ts
- marker-correction.ts
- offices.ts
- service-health.ts
- source-review-evidence.ts
- QuestionStepper.tsx
- move-aside.ts
- cost-ledger.ts
- telemetry.ts
- recorded-gh-command.ts
- engine.ts
- pr-observation-graphql.ts
- investigation/wake.ts
- inspect.ts
- delivery-task.ts
- observe-github-merges.ts
- RateLimitSamples
- refresh-issue-state.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- scan.ts
- .pump
- jira-azure/issue-publication.ts
- digest
- audit-plan-candidates.cjs
- reconcileGitHubWrite
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- repair-publisher.ts
- captureLearning
- projects.ts
- publish-refresh.cjs
- recovery-read-scope.ts
- supervision/session.ts
- copy.ts
- audit.ts
- .getEffect
- github-delivery.ts
- local-config.ts
- assign-unowned-issue.ts
- incidents/routes.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- coordination-pump.ts
- useLiveTiming.ts
- packed-consumer-pnpm.ts
- it-request.ts
- pnpm-age-violation.ts
- recover.ts
- RecoveryReadEvidence
- useOfficePreferences.ts
- TelemetryPanel.tsx
- ticket-evidence.ts
- handsOff
- ref_zod
- readiness/failed-check-diagnosis.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- dependency-bots/adopt.ts
- reuse-quality.mjs
- claude-session-inventory.ts
- failed-check-execution.ts
- wiki-observation.ts
- command
- StageResult
- call-ledger.ts
- follow-operations.ts
- reconcile-merges.cjs
- coordination.ts
- assignment-prompt.ts
- poll-timings.ts
- connectWith
- on-merge-sync.cjs
- OfficeConfigView.tsx
- interrupted-work-recovery.ts
- release-unpark.ts
- repair-tip.ts
- HistoryRefusal
- checkedProjectKey
- windowFor
- history-budget.ts
- record-push.ts
- work.ts
- transport.ts
- candidate-build.ts
- telemetry/report.ts
- validate_pr_body.cjs
- sanitize
- cost-totals.ts
- release-marker-policy.ts
- claude-session-context.ts
- detail-html.cjs
- compare-handoffs.ts
- requeue-returned.ts
- serve-graph.cjs
- scheduler.ts
- deployment-fence.ts
- delivery-ownership.ts
- validate_wiki_pr_body.cjs
- unit-test-scope.mjs
- session-coverage.ts
- session-snapshot-cleanup.ts
- restoreInPlace
- wait-idle.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- constellation-runtime.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- jira-reads.ts
- transition-readback.ts
- harnessDelivers
- pilot-delivery.ts
- original-evidence.ts
- assignment-poll-interval.ts
- Store
- linked-pickup.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 808 edges
2. `TicketJob` - 453 edges
3. `digest()` - 393 edges
4. `command()` - 246 edges
5. `GitHubDelivery` - 243 edges
6. `holdReason()` - 203 edges
7. `currentAssignment()` - 187 edges
8. `workKey()` - 179 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 153 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts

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
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`

## Communities (220 total, 8 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.09
Nodes (41): dueSlackReread(), rereadUncertainSlack(), runningRevision(), vendorReadbackConversationHistory(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved() (+33 more)

### Community 1 - "shared.ts"
Cohesion: 0.05
Nodes (78): OwnerStepItem, args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay (+70 more)

### Community 2 - "activeEffectId"
Cohesion: 0.05
Nodes (115): basePreflightLane(), resumeBasePreflightBoard(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), harnessBlockMove(), harnessParkedCard() (+107 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (134): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+126 more)

### Community 4 - "request.ts"
Cohesion: 0.07
Nodes (76): maintenanceCandidate(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), subjectEffects(), botAccount() (+68 more)

### Community 5 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (112): assessDeliveryEligibility(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+104 more)

### Community 6 - "trial-proof.ts"
Cohesion: 0.12
Nodes (41): keychainKeySource(), fetchTransport(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile() (+33 more)

### Community 7 - "repair.ts"
Cohesion: 0.07
Nodes (69): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+61 more)

### Community 8 - "index.tsx"
Cohesion: 0.06
Nodes (92): TeamView, lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply() (+84 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (101): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest(), recordLearningOpportunity() (+93 more)

### Community 10 - "knowledge.ts"
Cohesion: 0.07
Nodes (47): brainMaintenance(), PUBLICATION_EVIDENCE, learningMetrics(), learningSignals(), recordAcceptedKnowledge(), recordCitations(), sameSubject(), knowledgeCitation() (+39 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (55): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+47 more)

### Community 12 - "follow-deploy.ts"
Cohesion: 0.07
Nodes (66): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), binding(), buildRunner(), deployFollow(), Input (+58 more)

### Community 13 - "OfficeProject"
Cohesion: 0.06
Nodes (56): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, covered() (+48 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (61): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+53 more)

### Community 15 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (55): retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), openDependabotPulls(), adoptDependencyBot() (+47 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (53): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+45 more)

### Community 17 - "recover-native.ts"
Cohesion: 0.07
Nodes (46): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact(), Ownership, rawHash(), recoverDiscovery() (+38 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (101): writerOutbox(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+93 more)

### Community 19 - "EffectIntent"
Cohesion: 0.06
Nodes (49): Write, assertEnrollable(), GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications() (+41 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.05
Nodes (70): knowledgeActivity(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), BrainGraph (+62 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (80): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+72 more)

### Community 22 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (35): acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+27 more)

### Community 23 - "index.ts"
Cohesion: 0.05
Nodes (63): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+55 more)

### Community 24 - "backlog-promotion.ts"
Cohesion: 0.09
Nodes (51): refreshBacklogPromotionOutbox(), Admission, admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+43 more)

### Community 25 - "http/commands.ts"
Cohesion: 0.08
Nodes (38): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+30 more)

### Community 26 - "outbox.ts"
Cohesion: 0.07
Nodes (45): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+37 more)

### Community 27 - "currentAssignment"
Cohesion: 0.04
Nodes (125): currentBoundWorker(), readBoundRecovery(), readBoundResult(), unsettledFor(), assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), recoverCompletedQuota() (+117 more)

### Community 28 - "features.ts"
Cohesion: 0.09
Nodes (27): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), planningContext(), FeatureApproval, FeatureAttempt, FeatureAuthority (+19 more)

### Community 29 - "digest"
Cohesion: 0.04
Nodes (99): reconcileConversation(), recoverCTOInput(), currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly() (+91 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.04
Nodes (71): activeDisplayRepair(), PacketInput, FixIdentity, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE (+63 more)

### Community 31 - "plan-handoff.ts"
Cohesion: 0.11
Nodes (36): eligibleForPlanRecovery(), assertPlanIssue(), assertPlanOwner(), canProposePlan(), issueInputs(), planBinding(), planningCandidate(), planWorker() (+28 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (57): [cmd,...rawArgs], AppTrialCommandIO, restoreInventory(), approvedReview(), approvedTargets(), checked(), digest, document (+49 more)

### Community 33 - "deploy.ts"
Cohesion: 0.06
Nodes (83): fenceTokenDigest(), absentAdmission(), compareAdmissions(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+75 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (77): releaseFunds(), ReleasedBy, writerReleaseEvidence(), canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility (+69 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (73): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+65 more)

### Community 36 - "observed.ts"
Cohesion: 0.09
Nodes (45): positiveProviderId(), chatRecords(), confirmedBy(), OfficeKnowledgeStore, synchronizeMethods(), Assignment, CheckedInput, CheckedMethod (+37 more)

### Community 37 - "command.ts"
Cohesion: 0.09
Nodes (42): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, Drive, driveOffice(), path() (+34 more)

### Community 38 - "agents.ts"
Cohesion: 0.04
Nodes (82): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+74 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (71): [id, job, ...extra], project, matchesCoveredCloseIntent(), assertOriginalClaims(), originalClaimEvidence(), originalWorkers(), fixedHandoffObservation(), matchesFixedObservation() (+63 more)

### Community 40 - "TicketJob"
Cohesion: 0.07
Nodes (46): Execute, installDependencies(), major(), removeAdoptedClone(), namedRepairIds(), withHarnessWork(), Check, harnessChecks() (+38 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (78): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+70 more)

### Community 42 - "sign-in-unpark.ts"
Cohesion: 0.14
Nodes (22): returnSelection(), assertCurrent(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait() (+14 more)

### Community 43 - "store-fingerprint.ts"
Cohesion: 0.14
Nodes (22): AdmissionComparison, AdmissionSnapshot, snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder(), comparableRow(), START_EVENT_KINDS (+14 more)

### Community 44 - "incidents.ts"
Cohesion: 0.10
Nodes (39): attributedRecords(), foldsItsRun(), ObservedIncident, ObservedSubject, incidentId(), details(), frozenKey(), planSync() (+31 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.06
Nodes (72): capabilityBlockedReviews(), latestReviews(), WriterEvidence, boundedEvidence(), groupCandidates(), expectedWait(), StopFacts, digest() (+64 more)

### Community 46 - "holdReason"
Cohesion: 0.03
Nodes (214): observePrerequisites(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+206 more)

### Community 47 - "requireProof"
Cohesion: 0.08
Nodes (69): operatorRollbackCredential(), assertPushCredential(), currentWriteCredential(), scope, withWriteCredential(), OFFICE_REPOSITORY, Publication, publishApproved() (+61 more)

### Community 48 - "display-check.ts"
Cohesion: 0.05
Nodes (88): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+80 more)

### Community 49 - "Offices"
Cohesion: 0.07
Nodes (13): connectInitiative(), CommittedBrain, hasUnsavedOfficeMirror(), proposeOfficeLessons(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons() (+5 more)

### Community 50 - "MaintenanceRun"
Cohesion: 0.09
Nodes (30): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly() (+22 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (53): admissionBlocker(), intakeControls(), automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals (+45 more)

### Community 52 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 53 - "own-work.ts"
Cohesion: 0.12
Nodes (25): nextAttemptAt(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops() (+17 more)

### Community 54 - "write-boundary.ts"
Cohesion: 0.05
Nodes (61): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppOnly, executeAppOnly() (+53 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "vendor-readback-action.ts"
Cohesion: 0.10
Nodes (32): currentOutbox(), followupAction(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, ActionState, ORDINARY_VENDOR_WORKER_UNAVAILABLE, vendorReadbackRoute() (+24 more)

### Community 57 - "workKey"
Cohesion: 0.10
Nodes (29): inspect(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, ClaimStore, originalClaimIds() (+21 more)

### Community 58 - "readBoundedNoFollowSync"
Cohesion: 0.10
Nodes (22): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+14 more)

### Community 59 - "marker-correction-task.ts"
Cohesion: 0.09
Nodes (46): StageContext, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), assertCorrectionCheckout(), assertMappedCheckout() (+38 more)

### Community 60 - "store/effects.ts"
Cohesion: 0.14
Nodes (24): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+16 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.06
Nodes (50): exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification, files(), invalid() (+42 more)

### Community 62 - "publish-pr.ts"
Cohesion: 0.06
Nodes (70): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+62 more)

### Community 63 - "Conversation.tsx"
Cohesion: 0.12
Nodes (29): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage() (+21 more)

### Community 64 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (86): BLOCK, assertDeliveryMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords() (+78 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (99): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+91 more)

### Community 66 - "conversations/slack.ts"
Cohesion: 0.13
Nodes (15): comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackResultSchema, SlackVerificationSchema, goalNoticeAuthorized() (+7 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (62): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+54 more)

### Community 68 - "owned-artifact.ts"
Cohesion: 0.08
Nodes (48): BoundedBytes, BoundedRead, byteIdentity(), done(), readBoundedNoFollow(), reasonOf(), attributedThread(), backfillClaudeCost() (+40 more)

### Community 69 - "MapView.tsx"
Cohesion: 0.05
Nodes (68): KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), MarkdownBody, Activity(), ActivityTimeline(), AssignmentKnowledge() (+60 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.07
Nodes (59): approveFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath() (+51 more)

### Community 71 - "daily-cto.ts"
Cohesion: 0.04
Nodes (73): deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+65 more)

### Community 72 - "pr-observation-shape.ts"
Cohesion: 0.15
Nodes (23): withGitHubOperation(), githubPRDescription(), failPRInventory(), PRInventoryError, closingDirectives(), ObservedPR, enumValue(), graphqlPR() (+15 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.10
Nodes (40): Finding, spentHours(), Project, Registry, ticketNumber(), approval, binding, commit (+32 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+44 more)

### Community 75 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 76 - "stage-result-schema.ts"
Cohesion: 0.07
Nodes (42): ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same() (+34 more)

### Community 77 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (40): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+32 more)

### Community 78 - "board-preflight.ts"
Cohesion: 0.05
Nodes (106): placedAfter(), spentPreflightRefusal(), hasOrdinaryLaneWrite(), laneEffectKey(), hasLaneEffect(), readBackLegacyLane(), Route, protectedAlertOriginal() (+98 more)

### Community 79 - "accessibility-sources.ts"
Cohesion: 0.14
Nodes (29): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), closingPull() (+21 more)

### Community 80 - "indeterminate"
Cohesion: 0.10
Nodes (37): Classification, ClassifyInput, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+29 more)

### Community 81 - "history-archive.ts"
Cohesion: 0.40
Nodes (7): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS

### Community 82 - "dependencies.ts"
Cohesion: 0.05
Nodes (68): initialManualStart(), recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+60 more)

### Community 83 - "process.ts"
Cohesion: 0.09
Nodes (34): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+26 more)

### Community 84 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 85 - "recover-source-scan.ts"
Cohesion: 0.14
Nodes (24): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, baselineOnly() (+16 more)

### Community 86 - "original-git.ts"
Cohesion: 0.14
Nodes (36): classifyMarkedCommits(), fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+28 more)

### Community 87 - "state-parts.ts"
Cohesion: 0.09
Nodes (26): redactedText(), checkpointLabel(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow (+18 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.08
Nodes (48): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+40 more)

### Community 89 - "Outbox.tsx"
Cohesion: 0.09
Nodes (25): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+17 more)

### Community 90 - "deploy-command.ts"
Cohesion: 0.13
Nodes (30): writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck, controllerStartFailure(), START_CHECK_TIMEOUT_MS, controllerOf(), deployCommand(), report() (+22 more)

### Community 91 - "project-bindings.ts"
Cohesion: 0.06
Nodes (58): az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+50 more)

### Community 92 - "marker-correction.ts"
Cohesion: 0.14
Nodes (23): CheckoutMismatch, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+15 more)

### Community 93 - "offices.ts"
Cohesion: 0.10
Nodes (64): commandFeature(), automaticIntakeWait(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget(), confirmBrief() (+56 more)

### Community 94 - "service-health.ts"
Cohesion: 0.07
Nodes (32): ITSpecialist, ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), ServiceContext, OfficeConfigInputs (+24 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (71): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding() (+63 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 97 - "move-aside.ts"
Cohesion: 0.35
Nodes (13): assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval(), purgeDisposal(), purgeRemoved() (+5 more)

### Community 98 - "cost-ledger.ts"
Cohesion: 0.08
Nodes (46): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+38 more)

### Community 99 - "telemetry.ts"
Cohesion: 0.10
Nodes (26): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+18 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "engine.ts"
Cohesion: 0.08
Nodes (12): noQuotaHold, ResumeProject, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), drainMaintenance() (+4 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.11
Nodes (31): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), isOid() (+23 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.06
Nodes (82): parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), planningOwner(), referInvestigation(), withoutProviderOccurrence(), caseContext(), turnHistory() (+74 more)

### Community 104 - "inspect.ts"
Cohesion: 0.14
Nodes (19): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+11 more)

### Community 105 - "delivery-task.ts"
Cohesion: 0.22
Nodes (12): scratchInstructions(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), compactSteps() (+4 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 107 - "RateLimitSamples"
Cohesion: 0.11
Nodes (8): GitHubCalls, AppPrincipals, credentialOptions(), QuotaGovernor, iso(), of(), RateLimitSamples, view()

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.07
Nodes (56): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+48 more)

### Community 110 - "common.cjs"
Cohesion: 0.18
Nodes (21): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+13 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 113 - ".pump"
Cohesion: 0.14
Nodes (15): DirectoryConnection, DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search (+7 more)

### Community 114 - "jira-azure/issue-publication.ts"
Cohesion: 0.13
Nodes (11): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+3 more)

### Community 115 - "digest"
Cohesion: 0.05
Nodes (74): ActionFact, ActionFactSchema, actionFacts(), ActionStores, currentContract(), finding(), readback, Source (+66 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.12
Nodes (35): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+27 more)

### Community 117 - "reconcileGitHubWrite"
Cohesion: 0.05
Nodes (89): coveredIssueReadback(), closure(), comment(), AlertContext, observeCoveredAlert(), coveredSubjects(), fixedPrewriter(), readBackOrThrow() (+81 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "repair-publisher.ts"
Cohesion: 0.19
Nodes (7): TrialProvider, RepairAction, Access, repairPublisher(), RepairTransport, Request, EffectReadback

### Community 122 - "captureLearning"
Cohesion: 0.19
Nodes (16): captureLearning(), actions, advanceRecovery(), Commit, RecoveryActions, planningHold(), teachPlanning(), due() (+8 more)

### Community 123 - "projects.ts"
Cohesion: 0.12
Nodes (17): project, [projectId, jobId, ...extra], LEGACY_JIRA_CONNECTION, file, project, root, ownProjectBindings(), explicitBindings() (+9 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (39): CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal (+31 more)

### Community 126 - "supervision/session.ts"
Cohesion: 0.16
Nodes (17): recoveryKey(), accountHeld(), workerPolicy, notify(), Observation, decision, Decision, Binding (+9 more)

### Community 127 - "copy.ts"
Cohesion: 0.13
Nodes (23): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+15 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (45): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+37 more)

### Community 129 - ".getEffect"
Cohesion: 0.06
Nodes (80): deliveryIntakeBlocker(), settleNotLanded(), rejectStalePromotions(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch (+72 more)

### Community 130 - "github-delivery.ts"
Cohesion: 0.04
Nodes (111): BasePreflightBoardRetry, assertNoModelFallback(), findingsBlock(), OPEN_FINDINGS_STOP, BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction() (+103 more)

### Community 131 - "local-config.ts"
Cohesion: 0.07
Nodes (52): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), goalEvidencePath() (+44 more)

### Community 132 - "assign-unowned-issue.ts"
Cohesion: 0.18
Nodes (18): DependencyBot, boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue (+10 more)

### Community 133 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (61): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+53 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (44): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+36 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "coordination-pump.ts"
Cohesion: 0.19
Nodes (27): MergeNotifications, implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState() (+19 more)

### Community 142 - "useLiveTiming.ts"
Cohesion: 0.18
Nodes (17): args, build, buildDisplay, confirmed, AzureBuild, lastWall, sample(), subscribe() (+9 more)

### Community 144 - "it-request.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 146 - "recover.ts"
Cohesion: 0.18
Nodes (15): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), verifySuccessorTag() (+7 more)

### Community 148 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.21
Nodes (19): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+11 more)

### Community 150 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (28): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+20 more)

### Community 151 - "handsOff"
Cohesion: 0.05
Nodes (120): reviewedImplementer(), handsOff(), DECISION_KINDS, needsDecision(), admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, reviewParkInstruction() (+112 more)

### Community 152 - "ref_zod"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 153 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.24
Nodes (14): completedCheckFailed(), describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), checkLogLimit, retainedCheckLog() (+6 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), walk(), association(), auditedDigests() (+16 more)

### Community 157 - "dependency-bots/adopt.ts"
Cohesion: 0.29
Nodes (13): closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), adoptOne(), Guard, headGuard() (+5 more)

### Community 158 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "failed-check-execution.ts"
Cohesion: 0.25
Nodes (13): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+5 more)

### Community 161 - "wiki-observation.ts"
Cohesion: 0.11
Nodes (22): recordObservedAction(), observeChecks(), Receipt, Run, sealChecks(), sealed, checks, checkWikiMerge() (+14 more)

### Community 162 - "command"
Cohesion: 0.13
Nodes (9): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint(), DeployCommandOptions, ControllerLaunch, CommandRegistry, inside() (+1 more)

### Community 163 - "StageResult"
Cohesion: 0.04
Nodes (61): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), savedStageCompletion(), dispatchExposure(), resolveModelRoute(), QuotaAttribution, recordQuotaWriterSettings(), boundCheckFiles() (+53 more)

### Community 164 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.04
Nodes (98): parseUniqueJson(), authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive() (+90 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "coordination.ts"
Cohesion: 0.05
Nodes (38): reconcileNoticeConfirmations(), savePickup(), dependencyCompletionKey(), BrainFollowup, checkpointOutcome(), Outcome, reconcileContinuations(), pruneCompletedReads() (+30 more)

### Community 168 - "assignment-prompt.ts"
Cohesion: 0.14
Nodes (22): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+14 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "connectWith"
Cohesion: 0.29
Nodes (7): twgProfile(), health(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 172 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 173 - "interrupted-work-recovery.ts"
Cohesion: 0.36
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 174 - "release-unpark.ts"
Cohesion: 0.31
Nodes (7): checking, due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, compare(), highestStableAtLeast(), parts()

### Community 175 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 176 - "HistoryRefusal"
Cohesion: 0.09
Nodes (52): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+44 more)

### Community 177 - "checkedProjectKey"
Cohesion: 0.05
Nodes (102): assessLessonGap(), assessment, sentence, assessments(), forLesson(), assignmentKnowledge(), attemptedFiling(), AssignmentHints (+94 more)

### Community 178 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 179 - "history-budget.ts"
Cohesion: 0.13
Nodes (15): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+7 more)

### Community 180 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 181 - "work.ts"
Cohesion: 0.08
Nodes (36): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), REPLACED, ITContext, recoveryHeld(), recoveryWait() (+28 more)

### Community 182 - "transport.ts"
Cohesion: 0.14
Nodes (20): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+12 more)

### Community 183 - "candidate-build.ts"
Cohesion: 0.09
Nodes (37): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+29 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+7 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "sanitize"
Cohesion: 0.07
Nodes (87): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+79 more)

### Community 187 - "cost-totals.ts"
Cohesion: 0.16
Nodes (17): isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext, inCostWindow() (+9 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (7): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 192 - "requeue-returned.ts"
Cohesion: 0.48
Nodes (6): requeueSpentPreflight(), busy(), placedAfterStop(), requeueReturned(), recheckCandidate(), requeueCandidateReview()

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.13
Nodes (16): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+8 more)

### Community 195 - "deployment-fence.ts"
Cohesion: 0.16
Nodes (12): resumeSwitch(), assertToken(), Body, DeploymentFence, DeploymentFenceState, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext (+4 more)

### Community 196 - "delivery-ownership.ts"
Cohesion: 0.33
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 199 - "session-coverage.ts"
Cohesion: 0.43
Nodes (7): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 202 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 217 - "jira-reads.ts"
Cohesion: 0.07
Nodes (49): intakeMembership(), jiraIntakePrompt(), jiraReadbackPrompt(), jiraReconcilePrompt(), jiraTransitionPrompt(), plainResume(), readbackDispatchGuidance(), historicalQAInterruptions() (+41 more)

### Community 218 - "transition-readback.ts"
Cohesion: 0.08
Nodes (42): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+34 more)

### Community 220 - "harnessDelivers"
Cohesion: 0.06
Nodes (71): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+63 more)

### Community 221 - "pilot-delivery.ts"
Cohesion: 0.17
Nodes (28): compatible(), issueKey(), validatePrerequisites(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature() (+20 more)

### Community 222 - "original-evidence.ts"
Cohesion: 0.31
Nodes (9): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), OriginalGap, originalWorkflowEvidence() (+1 more)

### Community 226 - "assignment-poll-interval.ts"
Cohesion: 0.16
Nodes (15): cleanupDue(), BACKLOG_PROMOTION, promotionBase(), promotionEffects(), defaultPickupStatus(), listenerHealth(), IDLE_POLL_INTERVAL_MS, idleForPolling() (+7 more)

### Community 228 - "Store"
Cohesion: 0.03
Nodes (110): qualify(), ConversationRetry, assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload (+102 more)

### Community 232 - "linked-pickup.ts"
Cohesion: 0.08
Nodes (48): appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues(), publicationClosingQuery, DEPENDABOT (+40 more)

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `shared.ts`, `activeEffectId`, `request.ts`, `metadata-admission.ts`, `trial-proof.ts`, `run-retrospective.ts`, `knowledge.ts`, `delivery-retry.ts`, `OfficeProject`, `assignment-poll.ts`, `conversations/conversations.ts`, `recover-native.ts`, `decide-review.ts`, `EffectIntent`, `retrospective-subject.ts`, `repair-activation.ts`, `investigations/ledger.ts`, `index.ts`, `backlog-promotion.ts`, `http/commands.ts`, `outbox.ts`, `currentAssignment`, `features.ts`, `digest`, `judge-resumes.ts`, `plan-handoff.ts`, `deploy.ts`, `resume-arrivals.ts`, `admit-improvement.ts`, `observed.ts`, `command.ts`, `agents.ts`, `ref_node_sqlite`, `TicketJob`, `ticket-stage-runner.ts`, `sign-in-unpark.ts`, `stopped-record.ts`, `holdReason`, `requireProof`, `display-check.ts`, `Offices`, `MaintenanceRun`, `scheduled-captures.ts`, `own-work.ts`, `write-boundary.ts`, `vendor-readback-action.ts`, `workKey`, `marker-correction-task.ts`, `store/effects.ts`, `publish-pr.ts`, `assertDeliveryMayMutate`, `trial-pr-edit.ts`, `conversations/slack.ts`, `owned-artifact.ts`, `features/workflow.ts`, `daily-cto.ts`, `hours-history.ts`, `blocker-followups.ts`, `pre-tool-vendor-readback.ts`, `board-preflight.ts`, `accessibility-sources.ts`, `indeterminate`, `dependencies.ts`, `run.ts`, `recover-source-scan.ts`, `original-git.ts`, `state-parts.ts`, `call-scope.ts`, `project-bindings.ts`, `marker-correction.ts`, `offices.ts`, `source-review-evidence.ts`, `cost-ledger.ts`, `engine.ts`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `inspect.ts`, `delivery-task.ts`, `observe-github-merges.ts`, `jira-time.ts`, `.pump`, `jira-azure/issue-publication.ts`, `digest`, `reconcileGitHubWrite`, `session-bridge.ts`, `repair-publisher.ts`, `captureLearning`, `copy.ts`, `.getEffect`, `github-delivery.ts`, `assign-unowned-issue.ts`, `incidents/routes.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `coordination-pump.ts`, `it-request.ts`, `recover.ts`, `ticket-evidence.ts`, `handsOff`, `ref_zod`, `readiness/failed-check-diagnosis.ts`, `dependency-bots/adopt.ts`, `wiki-observation.ts`, `command`, `StageResult`, `follow-operations.ts`, `coordination.ts`, `assignment-prompt.ts`, `poll-timings.ts`, `interrupted-work-recovery.ts`, `release-unpark.ts`, `HistoryRefusal`, `checkedProjectKey`, `record-push.ts`, `work.ts`, `candidate-build.ts`, `sanitize`, `cost-totals.ts`, `requeue-returned.ts`, `scheduler.ts`, `jira-reads.ts`, `transition-readback.ts`, `harnessDelivers`, `pilot-delivery.ts`, `original-evidence.ts`, `assignment-poll-interval.ts`, `linked-pickup.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08549019607843138 - nodes in this community are weakly interconnected._
- **Why does `JsonLayers` connect `security.ts` to `incidents/routes.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04845967462789893 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `scheduled-work.ts`, `shared.ts`, `activeEffectId`, `github-delivery.ts`, `request.ts`, `metadata-admission.ts`, `officeTime`, `index.tsx`, `run-retrospective.ts`, `delivery-retry.ts`, `coordination-pump.ts`, `App.tsx`, `assignment-poll.ts`, `conversations/conversations.ts`, `recover-native.ts`, `recover.ts`, `decide-review.ts`, `retrospective-subject.ts`, `handsOff`, `backlog-promotion.ts`, `readiness/failed-check-diagnosis.ts`, `outbox.ts`, `currentAssignment`, `dependency-bots/adopt.ts`, `digest`, `plan-handoff.ts`, `wiki-observation.ts`, `resume-arrivals.ts`, `StageResult`, `agents.ts`, `ref_node_sqlite`, `coordination.ts`, `ticket-stage-runner.ts`, `sign-in-unpark.ts`, `interrupted-work-recovery.ts`, `release-unpark.ts`, `holdReason`, `HistoryRefusal`, `stopped-record.ts`, `record-push.ts`, `work.ts`, `workKey`, `sanitize`, `marker-correction-task.ts`, `publish-pr.ts`, `assertDeliveryMayMutate`, `trial-pr-edit.ts`, `requeue-returned.ts`, `scheduler.ts`, `board-preflight.ts`, `dependencies.ts`, `original-git.ts`, `call-scope.ts`, `harnessDelivers`, `marker-correction.ts`, `original-evidence.ts`, `pilot-delivery.ts`, `assignment-poll-interval.ts`, `Store`, `investigation/wake.ts`, `linked-pickup.ts`, `delivery-task.ts`, `observe-github-merges.ts`, `inspect.ts`, `scan.ts`, `reconcileGitHubWrite`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `activeEffectId` be split into smaller, more focused modules?**
  _Cohesion score 0.05446148483792262 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05582922824302135 - nodes in this community are weakly interconnected._