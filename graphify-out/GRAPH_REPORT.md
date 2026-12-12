# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1717 files · ~760,180 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9357 nodes · 42997 edges · 208 communities (199 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1342 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cef694f8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workKey
- holdReason
- digest
- covered-alert/observe.ts
- index.tsx
- HistoryRefusal
- agents.ts
- knowledge/routes.ts
- OfficeSnapshot
- run-retrospective.ts
- shared.ts
- MapView.tsx
- officeTime
- worker-runtime.ts
- deliveryInputSha256
- team-conversation-pump.ts
- App.tsx
- index.ts
- resume-arrivals.ts
- jiraBinding
- features/commands.ts
- retired-completion.ts
- stopped-record.ts
- Conversation.tsx
- delivery-retry.ts
- metadata-recheck-cards.ts
- project-graphql.ts
- TicketJob
- scheduled-captures.ts
- setup-stop-cap.ts
- accept-stage-result.ts
- rollback.ts
- OfficeScene.tsx
- redactEvidence
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- jira-stage.ts
- source-review-evidence.ts
- coordination.ts
- pr-observation-graphql.ts
- intent.ts
- pilot-delivery.ts
- .transaction
- admit-repair-waits.ts
- deploy-command.ts
- cms-handoff/capture.ts
- outbox.ts
- run-accounting.ts
- .getEffect
- .emit
- process.ts
- run.ts
- knowledge.ts
- state-parts.ts
- enrollment-gate.ts
- call-scope.ts
- rate-limit-samples.ts
- time-scope.ts
- Store
- deploy-plan.ts
- sanitize
- jiraBinding
- scheduled-captures.ts
- record-trigger.ts
- Ticket
- maintenance/maintenance.ts
- record-trigger.ts
- features.ts
- TelemetryPanel.tsx
- source-scan-archive.ts
- ticket-evidence.ts
- ref_node_path
- refusal-capture.ts
- assignments.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- deploy-context.ts
- write-boundary.ts
- backup-stores.ts
- own-work.ts
- marker-correction.ts
- route-activation.ts
- controller-runtime.ts
- owned-artifact.ts
- it-specialist.ts
- daily-cto.ts
- scheduler.ts
- ITDeskBlockers.tsx
- npm-inventory.ts
- OfficeSnapshot
- common.cjs
- weekly-rollup.ts
- local-history.ts
- merge-wiki-sync.cjs
- request.ts
- retrospective-subject.ts
- app-config.ts
- observe-github-merges.ts
- github-delivery.ts
- handsOff
- service-health.ts
- credential-spans.ts
- bare-value.ts
- draft-provenance.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- supersedingDelivery
- replay.ts
- session-bridge.ts
- installation-token.ts
- routing.cjs
- session-context-client.ts
- ref_zod
- deploy.ts
- on-merge-sync.cjs
- assignment-poll.ts
- trial-packet.ts
- original-git.ts
- archive-plan.cjs
- Effects
- OfficeProject
- resume-control.ts
- readBoundedBytesNoFollowSync
- retry-entry.ts
- resume-after-sign-in.ts
- cost-ledger.ts
- poll-timings.ts
- security.ts
- session-bridge.ts
- harness-baseline.ts
- provider-observation.ts
- follow-production.ts
- report-evidence.ts
- http/commands.ts
- validate_wiki_pr_body.cjs
- engine.ts
- conversations/conversations.ts
- dependabot-tracker-timeline.ts
- history-budget.ts
- session-context-file.ts
- DeploymentFence
- investigations/ledger.ts
- work.ts
- session-scope.ts
- record-push.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- github-calls.ts
- write-inventory.ts
- bareSpans
- continue-ownership-read.ts
- timed-statements.ts
- readiness/failed-check-diagnosis.ts
- vendor-readback-action.ts
- source-review-boundary.ts
- command-registry.ts
- ref_node_child_process
- metadata-park-words.ts
- retire-history.ts
- closeout-supervision-proof.ts
- original-evidence.ts
- commit-object.ts
- cms-handoff/ledger.ts
- cms-source-coverage-view.ts
- repoRoot
- audit.ts
- reconcile-merges.cjs
- telemetry/report.ts
- refresh-issue-state.cjs
- release-marker-policy.ts
- server/cli.ts
- restoreInPlace
- RecoveryReadEvidence
- spawn-command.ts
- unblock-brief.ts
- SessionBridge
- office-qa-handoff.ts
- packed-consumer-pnpm.ts
- MaintenanceRun
- admit-improvement.ts
- judge-resumes.ts
- brain-maintenance.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- retire-backlogged.ts
- pnpm-age-violation.ts
- extract-worker.mjs
- inspect.ts
- restart-writer.ts
- unit-test-scope.mjs
- lesson-selection.ts
- excerpts.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- continue-access-only-plan.ts
- session-snapshot-cleanup.ts
- incident-command.ts
- install-service.mjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 663 edges
2. `TicketJob` - 401 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 215 edges
5. `command()` - 189 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 145 edges
9. `StageResult` - 144 edges
10. `workKey()` - 131 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts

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

## Communities (208 total, 9 thin omitted)

### Community 0 - "workKey"
Cohesion: 0.10
Nodes (33): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet() (+25 more)

### Community 1 - "holdReason"
Cohesion: 0.03
Nodes (229): closeoutReceipt(), quotaProposal(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+221 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (120): hasUncertainEffects(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+112 more)

### Community 3 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (49): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row, matchesCoveredCloseIntent() (+41 more)

### Community 4 - "index.tsx"
Cohesion: 0.05
Nodes (93): lessonDecisionState(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors (+85 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.12
Nodes (34): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+26 more)

### Community 6 - "agents.ts"
Cohesion: 0.05
Nodes (47): ConversationResultSchema, followupReadOnly(), itChatPrompt(), slackSendPrompt(), slackVerifyPrompt(), SlackVerificationSchema, HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE (+39 more)

### Community 7 - "knowledge/routes.ts"
Cohesion: 0.10
Nodes (24): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+16 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (101): writerOutbox(), jiraQueueProgress(), nextStage(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail() (+93 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.09
Nodes (44): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), BrainOverlap (+36 more)

### Community 10 - "shared.ts"
Cohesion: 0.04
Nodes (115): readBoundRecovery(), readBoundResult(), inspect(), outputs, pendingQuotaWriter(), hasOrdinaryLaneWrite(), actionInventory(), NativeAction (+107 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.04
Nodes (90): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+82 more)

### Community 12 - "officeTime"
Cohesion: 0.05
Nodes (131): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+123 more)

### Community 13 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (42): SlackResultSchema, candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened() (+34 more)

### Community 14 - "deliveryInputSha256"
Cohesion: 0.05
Nodes (106): OPEN_FINDINGS_STOP, DECISION_KINDS, needsDecision(), admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, APPROACH_GUARD_REJECTION, APPROACH_GUIDANCE (+98 more)

### Community 15 - "team-conversation-pump.ts"
Cohesion: 0.12
Nodes (32): assertConversationReadback(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+24 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (66): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+58 more)

### Community 17 - "index.ts"
Cohesion: 0.03
Nodes (99): project, [projectId, jobId, ...extra], [id, job, ...extra], project, ctoChatPrompt(), READABLE_REPLY, DISMISSAL_CITATIONS, dismissalRequest() (+91 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (63): coveredAuthority(), deliveryAdmission(), DeliveryAuthorityInput, canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+55 more)

### Community 19 - "jiraBinding"
Cohesion: 0.08
Nodes (64): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+56 more)

### Community 20 - "features/commands.ts"
Cohesion: 0.23
Nodes (17): commandFeature(), reviewQuestions(), assertEnrollable(), GitHubFeaturePublisher, applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget() (+9 more)

### Community 21 - "retired-completion.ts"
Cohesion: 0.12
Nodes (20): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion, digest (+12 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.09
Nodes (52): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, fingerprint(), normalizeCause(), IncidentCollector (+44 more)

### Community 23 - "Conversation.tsx"
Cohesion: 0.08
Nodes (38): ChatMarkdown(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown, MessageText(), slackMessageStatus() (+30 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (53): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+45 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.10
Nodes (57): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, startMetadataParkReadBack(), advanceHistoricalPark() (+49 more)

### Community 26 - "project-graphql.ts"
Cohesion: 0.05
Nodes (107): resumeBasePreflightBoard(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+99 more)

### Community 27 - "TicketJob"
Cohesion: 0.04
Nodes (98): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), assertDeliveryMayMutate(), retryRead(), runHarnessStage(), harnessDelivers() (+90 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.08
Nodes (51): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+43 more)

### Community 29 - "setup-stop-cap.ts"
Cohesion: 0.09
Nodes (34): parksInJira(), readbackDispatchGuidance(), OUTCOME, qaComment(), remote(), STAGE, currentEnvironmentWait(), environmentWait() (+26 more)

### Community 30 - "accept-stage-result.ts"
Cohesion: 0.07
Nodes (51): currentBoundWorker(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), assertRefusalInputs() (+43 more)

### Community 31 - "rollback.ts"
Cohesion: 0.16
Nodes (25): append(), assertNext(), deployJournalPath(), DeployJournalView, DeployStepState, Entry, Header, Id (+17 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (63): labels, toolActivity(), workerActivity(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark() (+55 more)

### Community 33 - "redactEvidence"
Cohesion: 0.11
Nodes (32): deliveryRetryDecisions(), attributedRecords(), foldsItsRun(), groupCandidates(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome (+24 more)

### Community 34 - "incidents.ts"
Cohesion: 0.10
Nodes (38): ObservedIncident, ObservedSubject, digest(), incidentId(), details(), planSync(), Provenance, retainedSubjectKeys() (+30 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (51): vendorReadbackConversationHistory(), gateRegisteredDelivery(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership() (+43 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+45 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "jira-stage.ts"
Cohesion: 0.08
Nodes (40): jiraChatPrompt(), intakeMembership(), movedHeadNote(), jiraReadbackPrompt(), jiraReconcilePrompt(), jiraTransitionPrompt(), plainResume(), jiraStagePrompt() (+32 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (67): original(), assertActionableFinding(), handoffFinding(), sourceHandoff(), readRetainedSource(), IssueEvidence, issueLines(), issueSource() (+59 more)

### Community 40 - "coordination.ts"
Cohesion: 0.03
Nodes (102): reconcileNoticeConfirmations(), AlertContext, pendingCoveredBinding(), deliveryIntakeBlocker(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop() (+94 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (50): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody() (+42 more)

### Community 42 - "intent.ts"
Cohesion: 0.12
Nodes (25): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+17 more)

### Community 43 - "pilot-delivery.ts"
Cohesion: 0.07
Nodes (67): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+59 more)

### Community 44 - ".transaction"
Cohesion: 0.08
Nodes (43): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), automaticIntakeWait(), helperTelemetry(), DELAYS (+35 more)

### Community 45 - "admit-repair-waits.ts"
Cohesion: 0.06
Nodes (67): citationFault(), CitationSchema, SourceVersions, sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison() (+59 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.12
Nodes (33): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+25 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (37): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+29 more)

### Community 48 - "outbox.ts"
Cohesion: 0.07
Nodes (42): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+34 more)

### Community 49 - "run-accounting.ts"
Cohesion: 0.04
Nodes (78): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+70 more)

### Community 50 - ".getEffect"
Cohesion: 0.04
Nodes (92): rejectStalePromotions(), defaultPickupStatus(), Write, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications() (+84 more)

### Community 51 - ".emit"
Cohesion: 0.08
Nodes (52): coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue() (+44 more)

### Community 52 - "process.ts"
Cohesion: 0.06
Nodes (42): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), JiraFeaturePublisher, inHistoryOf() (+34 more)

### Community 53 - "run.ts"
Cohesion: 0.11
Nodes (27): failureOutranks(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, investigationHeld(), INVOCATION_SOURCE_REFS (+19 more)

### Community 54 - "knowledge.ts"
Cohesion: 0.06
Nodes (37): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, BRAIN_SCOPE, SUBJECT (+29 more)

### Community 55 - "state-parts.ts"
Cohesion: 0.19
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 56 - "enrollment-gate.ts"
Cohesion: 0.40
Nodes (13): currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+5 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.10
Nodes (40): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+32 more)

### Community 58 - "rate-limit-samples.ts"
Cohesion: 0.13
Nodes (17): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, PROMPTS, WriteCredential, credentialOptions(), currentWriteCredential() (+9 more)

### Community 59 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 60 - "Store"
Cohesion: 0.06
Nodes (72): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, coveredIssueReadback(), closure() (+64 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.12
Nodes (38): releaseIdentity(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+30 more)

### Community 62 - "sanitize"
Cohesion: 0.08
Nodes (43): archiveOldReports(), RETAINED_REPORTS, AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+35 more)

### Community 63 - "jiraBinding"
Cohesion: 0.21
Nodes (5): contentSchema(), JiraIssuePublisher, jiraIntakePrompt(), publicationDescription(), jiraBinding()

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (44): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), createFeature(), assessmentSignal(), AssessmentSignals (+36 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.11
Nodes (39): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+31 more)

### Community 66 - "Ticket"
Cohesion: 0.10
Nodes (24): carriedNotRepeated(), changeScopeNote(), Scoped, verifyContinuationPreservation(), implementationWorkerContext(), officeRefusedQA(), QA_STAGES, REFUSED_RECEIPT (+16 more)

### Community 67 - "maintenance/maintenance.ts"
Cohesion: 0.09
Nodes (25): qualify(), maintenancePolicies(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+17 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.11
Nodes (37): bindLegacyRetries(), LEGACY_LIMIT, isBlocking(), baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning() (+29 more)

### Community 69 - "features.ts"
Cohesion: 0.09
Nodes (40): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+32 more)

### Community 70 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (37): AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+29 more)

### Community 71 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+11 more)

### Community 72 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (37): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+29 more)

### Community 73 - "ref_node_path"
Cohesion: 0.07
Nodes (48): recoverCTOInput(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute (+40 more)

### Community 74 - "refusal-capture.ts"
Cohesion: 0.27
Nodes (5): QuotaGovernor, Resource, CapturedFailure, captures, GitHubRefusalEvidence

### Community 75 - "assignments.ts"
Cohesion: 0.12
Nodes (21): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), AssignmentLookups, Binding (+13 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.09
Nodes (54): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+46 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.14
Nodes (31): commentId(), CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+23 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.07
Nodes (50): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+42 more)

### Community 79 - "deploy-context.ts"
Cohesion: 0.11
Nodes (21): StoreDatabase, ControllerEffects, DEPLOY_PROJECT, ControllerMachine, DEFAULT_TIMINGS, DeployContext, DeployTimings, bootout() (+13 more)

### Community 80 - "write-boundary.ts"
Cohesion: 0.06
Nodes (69): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+61 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.09
Nodes (38): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+30 more)

### Community 82 - "own-work.ts"
Cohesion: 0.11
Nodes (32): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run, stoppedReadFailure() (+24 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.07
Nodes (68): readQuotaCandidate(), readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), Candidate (+60 more)

### Community 84 - "route-activation.ts"
Cohesion: 0.13
Nodes (33): ActiveEntry, RollbackEntry, RouteEntry, admitTrial(), appHistory(), bindingMatches(), configuredBinding(), held() (+25 more)

### Community 85 - "controller-runtime.ts"
Cohesion: 0.11
Nodes (26): alive(), option(), realMachine(), runController(), deploy(), exclusively(), unfinishedDeployments(), Commit (+18 more)

### Community 86 - "owned-artifact.ts"
Cohesion: 0.09
Nodes (31): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), LOCAL_BINDINGS, BoundedBytes, done(), readBoundedNoFollow() (+23 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.13
Nodes (23): replacedReadback(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+15 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.05
Nodes (43): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+35 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.09
Nodes (20): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+12 more)

### Community 90 - "ITDeskBlockers.tsx"
Cohesion: 0.18
Nodes (18): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), itAgent(), itDiagnostics(), itFollowUpView() (+10 more)

### Community 91 - "npm-inventory.ts"
Cohesion: 0.24
Nodes (13): assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack(), relative() (+5 more)

### Community 92 - "OfficeSnapshot"
Cohesion: 0.09
Nodes (32): knowledgeOutbox(), DailyCTOSummary, checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+24 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 94 - "weekly-rollup.ts"
Cohesion: 0.13
Nodes (28): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult (+20 more)

### Community 95 - "local-history.ts"
Cohesion: 0.12
Nodes (22): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+14 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "request.ts"
Cohesion: 0.10
Nodes (51): REBASE, rebaseArgs(), rebaseComment(), belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects() (+43 more)

### Community 98 - "retrospective-subject.ts"
Cohesion: 0.13
Nodes (23): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, clip(), maintenanceBlockedId(), MaintenanceCandidate, maintenanceCandidates() (+15 more)

### Community 99 - "app-config.ts"
Cohesion: 0.21
Nodes (17): effectId(), entry(), fail(), KeychainKeySource, KnownProject, only(), parseGitHubApp(), positive() (+9 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "github-delivery.ts"
Cohesion: 0.04
Nodes (104): BasePreflightBoardRetry, writerRestartInstruction(), findingsBlock(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), publishedClosingIssues() (+96 more)

### Community 102 - "handsOff"
Cohesion: 0.06
Nodes (89): refreshBacklogPromotionOutbox(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+81 more)

### Community 103 - "service-health.ts"
Cohesion: 0.12
Nodes (21): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+13 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 105 - "bare-value.ts"
Cohesion: 0.16
Nodes (20): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+12 more)

### Community 106 - "draft-provenance.ts"
Cohesion: 0.16
Nodes (21): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+13 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (17): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), ContextThread, contextThread(), postedProjects() (+9 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "supersedingDelivery"
Cohesion: 0.18
Nodes (16): finishLegacyItReadback(), finishSupersededReadback(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), Input, supersedeSlackDelivery() (+8 more)

### Community 110 - "replay.ts"
Cohesion: 0.15
Nodes (19): blobJson(), cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree, hasExpectedHeading() (+11 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.13
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "installation-token.ts"
Cohesion: 0.16
Nodes (16): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, fetchTransport(), HttpsTransport, InstallationToken (+8 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.09
Nodes (14): ConversationRetry, reconcileConversation(), assertQuestionVisibility(), pendingQuestions(), QuestionNotifications, leadershipContext(), knowledgeEntries(), knowledgeOfficeState() (+6 more)

### Community 115 - "ref_zod"
Cohesion: 0.07
Nodes (52): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), goalEvidencePath() (+44 more)

### Community 116 - "deploy.ts"
Cohesion: 0.18
Nodes (21): Body, DeploymentFenceState, fenceTokenDigest(), abandon(), advance(), operationPaths(), ROLLED_BACK, createDeployToken() (+13 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 118 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (69): currentOutbox(), queueMergeNotice(), disqualifiedPlacements, initialBacklogStatus(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+61 more)

### Community 119 - "trial-packet.ts"
Cohesion: 0.12
Nodes (23): ProofComment, QualifyEntry, approvedEntry(), AppTrialPacket, bindPacket(), BoundTrial, common, digest (+15 more)

### Community 120 - "original-git.ts"
Cohesion: 0.09
Nodes (48): Classification, ClassifyInput, classifyMarkedCommits(), fetchMissingTips(), Candidate, MarkerObservation, hasCommit(), isSha() (+40 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - "Effects"
Cohesion: 0.07
Nodes (34): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+26 more)

### Community 123 - "OfficeProject"
Cohesion: 0.18
Nodes (16): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, OfficeConfigInputs, officeConfigRoute() (+8 more)

### Community 124 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): ResumeArrivalsInput, absent(), ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 125 - "readBoundedBytesNoFollowSync"
Cohesion: 0.11
Nodes (26): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+18 more)

### Community 126 - "retry-entry.ts"
Cohesion: 0.15
Nodes (25): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+17 more)

### Community 127 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.11
Nodes (39): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+31 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 134 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 135 - "report-evidence.ts"
Cohesion: 0.12
Nodes (26): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, GATE_REFUSED, QA_STAGES (+18 more)

### Community 136 - "http/commands.ts"
Cohesion: 0.09
Nodes (30): requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection, sha (+22 more)

### Community 137 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 138 - "engine.ts"
Cohesion: 0.07
Nodes (11): noQuotaHold, ResumeProject, checkMail(), drainMail(), requestMail(), enableNightly(), drainMaintenance(), reconcileMaintenance() (+3 more)

### Community 139 - "conversations/conversations.ts"
Cohesion: 0.09
Nodes (34): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpIT() (+26 more)

### Community 140 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (11): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+3 more)

### Community 141 - "history-budget.ts"
Cohesion: 0.24
Nodes (6): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, Execute

### Community 142 - "session-context-file.ts"
Cohesion: 0.17
Nodes (17): Bound, packContextFailure(), PackedContextFailure, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+9 more)

### Community 143 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 144 - "investigations/ledger.ts"
Cohesion: 0.12
Nodes (28): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), concernsInvestigation() (+20 more)

### Community 145 - "work.ts"
Cohesion: 0.11
Nodes (22): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), READ_OPERATIONS, RETAINED_PER_ACTION (+14 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.20
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 147 - "record-push.ts"
Cohesion: 0.12
Nodes (25): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+17 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 150 - "plans.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 151 - "github-calls.ts"
Cohesion: 0.11
Nodes (15): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, bindGitHubRunner() (+7 more)

### Community 152 - "write-inventory.ts"
Cohesion: 0.16
Nodes (11): GitHubAppConfig, boardAction(), InventoryEntry, Publisher, worker(), WRITE_INVENTORY, MUTATIONS, routeMutations() (+3 more)

### Community 153 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 154 - "continue-ownership-read.ts"
Cohesion: 0.23
Nodes (14): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+6 more)

### Community 155 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 156 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.14
Nodes (26): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+18 more)

### Community 157 - "vendor-readback-action.ts"
Cohesion: 0.22
Nodes (13): ActionState, ORDINARY_VENDOR_WORKER_UNAVAILABLE, vendorReadbackRoute(), isCmsVendorStop(), refusals, strictVendorRejectionHint(), VENDOR_READBACK_DONE, VENDOR_READBACK_PENDING (+5 more)

### Community 158 - "source-review-boundary.ts"
Cohesion: 0.22
Nodes (16): sourceGap, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 159 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 161 - "metadata-park-words.ts"
Cohesion: 0.32
Nodes (11): plainWords(), tidy(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+3 more)

### Community 162 - "retire-history.ts"
Cohesion: 0.24
Nodes (9): readHistoryScope(), enqueueHistoryRetirement(), historicalRecordDigest(), Intent, records(), retireIncompleteHistory(), recordAdmission(), HistoryRetirement (+1 more)

### Community 163 - "closeout-supervision-proof.ts"
Cohesion: 0.23
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+3 more)

### Community 164 - "original-evidence.ts"
Cohesion: 0.27
Nodes (10): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+2 more)

### Community 165 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 166 - "cms-handoff/ledger.ts"
Cohesion: 0.13
Nodes (26): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+18 more)

### Community 167 - "cms-source-coverage-view.ts"
Cohesion: 0.36
Nodes (8): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), cmsSourceCoverageMode(), CmsSourceCoverageView

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "telemetry/report.ts"
Cohesion: 0.10
Nodes (27): JiraAttempt, JiraWorklogExpected, Ledger, Read, TimeLedger, missedSinceVerified(), Readback, READBACK_INTERVAL_MS (+19 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 175 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 177 - "spawn-command.ts"
Cohesion: 0.11
Nodes (27): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At, Errno, errno() (+19 more)

### Community 178 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 179 - "SessionBridge"
Cohesion: 0.26
Nodes (8): DesktopSessions, SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 180 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 182 - "MaintenanceRun"
Cohesion: 0.09
Nodes (44): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands() (+36 more)

### Community 183 - "admit-improvement.ts"
Cohesion: 0.23
Nodes (14): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+6 more)

### Community 184 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (64): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, recordIncidentEvent(), replayed() (+56 more)

### Community 186 - "brain-maintenance.ts"
Cohesion: 0.12
Nodes (22): ProducedIssue, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+14 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "retire-backlogged.ts"
Cohesion: 0.10
Nodes (33): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+25 more)

### Community 191 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "inspect.ts"
Cohesion: 0.14
Nodes (18): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+10 more)

### Community 195 - "restart-writer.ts"
Cohesion: 0.13
Nodes (27): unreplayableQuotaWriter(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter (+19 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (38): guidanceExcerpt(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection, lessonText() (+30 more)

### Community 198 - "excerpts.ts"
Cohesion: 0.39
Nodes (5): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), workflowLogExcerpts()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 211 - "continue-access-only-plan.ts"
Cohesion: 0.44
Nodes (7): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), SKILLS

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 221 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 222 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `workKey`, `holdReason`, `digest`, `covered-alert/observe.ts`, `HistoryRefusal`, `agents.ts`, `knowledge/routes.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `shared.ts`, `worker-runtime.ts`, `deliveryInputSha256`, `team-conversation-pump.ts`, `index.ts`, `resume-arrivals.ts`, `jiraBinding`, `features/commands.ts`, `retired-completion.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `project-graphql.ts`, `TicketJob`, `scheduled-captures.ts`, `setup-stop-cap.ts`, `accept-stage-result.ts`, `OfficeScene.tsx`, `redactEvidence`, `scheduled-work.ts`, `blocker-followups.ts`, `jira-stage.ts`, `source-review-evidence.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `intent.ts`, `pilot-delivery.ts`, `.transaction`, `admit-repair-waits.ts`, `cms-handoff/capture.ts`, `run-accounting.ts`, `.getEffect`, `.emit`, `process.ts`, `run.ts`, `state-parts.ts`, `enrollment-gate.ts`, `time-scope.ts`, `sanitize`, `scheduled-captures.ts`, `Ticket`, `maintenance/maintenance.ts`, `record-trigger.ts`, `ticket-evidence.ts`, `ref_node_path`, `assignments.ts`, `recovery-read-scope.ts`, `trial-comment.ts`, `jira-time.ts`, `deploy-context.ts`, `write-boundary.ts`, `own-work.ts`, `marker-correction.ts`, `route-activation.ts`, `owned-artifact.ts`, `it-specialist.ts`, `daily-cto.ts`, `scheduler.ts`, `ITDeskBlockers.tsx`, `OfficeSnapshot`, `weekly-rollup.ts`, `request.ts`, `retrospective-subject.ts`, `observe-github-merges.ts`, `github-delivery.ts`, `handsOff`, `draft-provenance.ts`, `supersedingDelivery`, `session-bridge.ts`, `session-context-client.ts`, `assignment-poll.ts`, `trial-packet.ts`, `original-git.ts`, `Effects`, `retry-entry.ts`, `resume-after-sign-in.ts`, `cost-ledger.ts`, `session-bridge.ts`, `provider-observation.ts`, `follow-production.ts`, `report-evidence.ts`, `http/commands.ts`, `engine.ts`, `conversations/conversations.ts`, `dependabot-tracker-timeline.ts`, `investigations/ledger.ts`, `record-push.ts`, `continue-ownership-read.ts`, `readiness/failed-check-diagnosis.ts`, `source-review-boundary.ts`, `retire-history.ts`, `closeout-supervision-proof.ts`, `original-evidence.ts`, `cms-handoff/ledger.ts`, `telemetry/report.ts`, `SessionBridge`, `MaintenanceRun`, `admit-improvement.ts`, `judge-resumes.ts`, `brain-maintenance.ts`, `retire-backlogged.ts`, `inspect.ts`, `restart-writer.ts`, `lesson-selection.ts`, `continue-access-only-plan.ts`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `workKey` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `workKey()` connect `workKey` to `holdReason`, `digest`, `covered-alert/observe.ts`, `http/commands.ts`, `shared.ts`, `dependabot-tracker-timeline.ts`, `work.ts`, `retired-completion.ts`, `stopped-record.ts`, `project-graphql.ts`, `TicketJob`, `scheduled-captures.ts`, `accept-stage-result.ts`, `retire-history.ts`, `scheduled-work.ts`, `coordination.ts`, `audit.ts`, `.getEffect`, `.emit`, `run.ts`, `Store`, `retire-backlogged.ts`, `restart-writer.ts`, `marker-correction.ts`, `it-specialist.ts`, `scheduler.ts`, `github-delivery.ts`, `handsOff`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.03169077641112916 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `cost-ledger.ts`, `holdReason`, `digest`, `session-bridge.ts`, `provider-observation.ts`, `agents.ts`, `knowledge/routes.ts`, `http/commands.ts`, `engine.ts`, `shared.ts`, `worker-runtime.ts`, `index.ts`, `record-push.ts`, `features/commands.ts`, `jiraBinding`, `retired-completion.ts`, `project-graphql.ts`, `TicketJob`, `scheduled-captures.ts`, `continue-ownership-read.ts`, `command-registry.ts`, `cms-handoff/ledger.ts`, `source-review-evidence.ts`, `coordination.ts`, `intent.ts`, `pilot-delivery.ts`, `.transaction`, `admit-repair-waits.ts`, `deploy-command.ts`, `cms-handoff/capture.ts`, `telemetry/report.ts`, `.getEffect`, `SessionBridge`, `MaintenanceRun`, `admit-improvement.ts`, `call-scope.ts`, `brain-maintenance.ts`, `rate-limit-samples.ts`, `Store`, `deploy-plan.ts`, `retire-backlogged.ts`, `sanitize`, `Ticket`, `restart-writer.ts`, `maintenance/maintenance.ts`, `source-scan-archive.ts`, `ticket-evidence.ts`, `ref_node_path`, `jira-time.ts`, `deploy-context.ts`, `write-boundary.ts`, `continue-access-only-plan.ts`, `controller-runtime.ts`, `owned-artifact.ts`, `scheduler.ts`, `weekly-rollup.ts`, `request.ts`, `github-delivery.ts`, `service-health.ts`, `session-bridge.ts`, `assignment-poll.ts`, `original-git.ts`, `Effects`, `OfficeProject`, `resume-control.ts`, `retry-entry.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.05038379879144211 - nodes in this community are weakly interconnected._
- **Should `covered-alert/observe.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08870056497175141 - nodes in this community are weakly interconnected._