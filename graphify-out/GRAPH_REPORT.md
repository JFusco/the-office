# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1719 files · ~762,134 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9372 nodes · 43092 edges · 213 communities (200 shown, 13 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1344 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `02c4233d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- owner-merged-stopped.ts
- .activeClaims
- metadata-admission.ts
- covered-alert/observe.ts
- OfficeSnapshot
- HistoryRefusal
- agents.ts
- assignments.ts
- OfficeSnapshot
- run-retrospective.ts
- activeEffectId
- MapView.tsx
- officeTime
- workKey
- decide-review.ts
- goal-reporting.ts
- App.tsx
- index.ts
- ref_node_crypto
- jiraBinding
- features/commands.ts
- MaintenanceRun
- stopped-record.ts
- knowledge/routes.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- worker-runtime.ts
- project-holds.ts
- scheduled-captures.ts
- coordination.ts
- currentAssignment
- deploy.ts
- OfficeScene.tsx
- jira-stage.ts
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- github-delivery.ts
- source-review-evidence.ts
- ref_node_util
- pr-observation-graphql.ts
- intent.ts
- pilot-delivery.ts
- .transaction
- incidents/routes.ts
- deploy-command.ts
- cms-handoff/capture.ts
- investigations/ledger.ts
- owned-artifact.ts
- EffectIntent
- .emit
- Ticket
- run.ts
- knowledge.ts
- ref_node_sqlite
- enrollment-gate.ts
- call-scope.ts
- github-calls.ts
- time-scope.ts
- shared.ts
- deploy-plan.ts
- provider-observation.ts
- project-graphql.ts
- scheduled-captures.ts
- record-trigger.ts
- accessibility-sources.ts
- maintenance/maintenance.ts
- record-trigger.ts
- QuestionStepper.tsx
- TelemetryPanel.tsx
- source-scan-archive.ts
- ticket-evidence.ts
- ref_node_path
- publish-metadata.ts
- metadata-assessment.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- stop-service.ts
- tracking-issue.ts
- backup-stores.ts
- own-work.ts
- marker-correction.ts
- write-boundary.ts
- controller-runtime.ts
- routing.ts
- it-specialist.ts
- daily-cto.ts
- scheduler.ts
- ServiceHealthPanel.tsx
- indeterminate
- goal-reviews.ts
- common.cjs
- weekly-rollup.ts
- jiraBinding
- merge-wiki-sync.cjs
- holdReason
- quota-writer-attribution.ts
- follow-production.ts
- notifications.ts
- queue-repairs.ts
- assignment-poll.ts
- service-health.ts
- credential-spans.ts
- GitHubDelivery
- draft-provenance.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- .getEffect
- RecoveryReadEvidence
- session-bridge.ts
- write-credential-scope.ts
- routing.cjs
- session-context-client.ts
- local-config.ts
- observe-metadata-patch.ts
- on-merge-sync.cjs
- offices.ts
- publish-pr.ts
- original-git.ts
- archive-plan.cjs
- team-conversation-pump.ts
- project-settings-summary.ts
- redact-evidence.ts
- launch-profile.ts
- lesson-selection.ts
- sign-in-unpark.ts
- cost-ledger.ts
- poll-timings.ts
- redactEvidence
- session-bridge.ts
- harness-baseline.ts
- model-routes.ts
- engine.ts
- report-evidence.ts
- http/commands.ts
- validate_wiki_pr_body.cjs
- github.ts
- sanitize
- metadata-context.ts
- checkout-status.ts
- session-context-file.ts
- DeploymentFence
- project-bindings.ts
- work.ts
- session-scope.ts
- delivery-task.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- validate-stage.ts
- telemetry/report.ts
- security.ts
- digest
- timed-statements.ts
- readiness/failed-check-diagnosis.ts
- conflict-refresh-budget.ts
- source-review-boundary.ts
- CommandRegistry
- ref_node_child_process
- metadata-park-words.ts
- commit-object.ts
- github-context.ts
- ownedPath
- pr-body.ts
- cms-handoff/ledger.ts
- workflow-log/assignment.ts
- serve-graph.cjs
- audit.ts
- reconcile-merges.cjs
- time-readback.ts
- refresh-issue-state.cjs
- release-marker-policy.ts
- server/cli.ts
- OfficeConfigView.tsx
- sealed-source-capture.ts
- spawn-command.ts
- CommandFailure
- LessonReviewState.tsx
- vendor-finding.ts
- reuse-quality.mjs
- vendor-readback-action.ts
- propose-improvements.ts
- judge-resumes.ts
- ref_zod
- brain-maintenance.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- review-advisories.ts
- effect.ts
- pnpm-age-violation.ts
- extract-worker.mjs
- workflow-log/capture.ts
- unblock-brief.ts
- restart-writer.ts
- unit-test-scope.mjs
- restoreInPlace
- transport.ts
- ClaudeStream
- JiraWorklogTransport
- TechnicalReviewRuntime
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- packed-consumer-pnpm.ts
- session-snapshot-cleanup.ts
- incident-command.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 664 edges
2. `TicketJob` - 403 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 216 edges
5. `command()` - 189 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `StageResult` - 145 edges
9. `OfficeSnapshot` - 145 edges
10. `workKey()` - 131 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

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

## Communities (213 total, 13 thin omitted)

### Community 0 - "owner-merged-stopped.ts"
Cohesion: 0.18
Nodes (19): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet() (+11 more)

### Community 1 - ".activeClaims"
Cohesion: 0.04
Nodes (106): recoverCTOInput(), readAttestedLeadResult(), checkAdoption(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation() (+98 more)

### Community 2 - "metadata-admission.ts"
Cohesion: 0.16
Nodes (28): matchesAttestedRevision(), attestedDescriptionProof(), isAttestedMetadataFinding(), currentAttestedRecheck(), uneditedDescription(), admitPRMetadata(), evaluatePRMetadata(), METADATA_FINDING_GUIDANCE (+20 more)

### Community 3 - "covered-alert/observe.ts"
Cohesion: 0.12
Nodes (37): coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), landedFix(), observeCoveredAlert(), observeOriginal(), assertOriginalClaims(), ClaimStore (+29 more)

### Community 4 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (112): checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+104 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (52): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+44 more)

### Community 6 - "agents.ts"
Cohesion: 0.04
Nodes (80): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+72 more)

### Community 7 - "assignments.ts"
Cohesion: 0.08
Nodes (39): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), AssignmentLookups (+31 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (114): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, backlogPromotionActionFields(), projectOutbox(), item(), syncOutbox() (+106 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (58): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+50 more)

### Community 10 - "activeEffectId"
Cohesion: 0.07
Nodes (81): resumeBasePreflightBoard(), NOT_AT_TARGET, hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite() (+73 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.04
Nodes (96): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+88 more)

### Community 12 - "officeTime"
Cohesion: 0.05
Nodes (126): OfficeProposal, RetrospectiveRecord, WeeklyRollup, clockOptions, day, Instant, milliseconds, minutes (+118 more)

### Community 13 - "workKey"
Cohesion: 0.08
Nodes (72): continuationNativeReview(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft(), routeReadyPostConflictPublication() (+64 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.08
Nodes (80): needsDecision(), admitTechnicalReviewPark(), assertRecoveredImplementationApproach(), recordJobApproach(), stopReason(), byteDigest(), pathWithin(), readReviewBytes() (+72 more)

### Community 15 - "goal-reporting.ts"
Cohesion: 0.11
Nodes (33): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+25 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (84): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, SlackDeliveryCard(), BrainDrawer(), releaseSoundEvents (+76 more)

### Community 17 - "index.ts"
Cohesion: 0.05
Nodes (67): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+59 more)

### Community 18 - "ref_node_crypto"
Cohesion: 0.10
Nodes (72): coveredAuthority(), compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites(), live(), retirementHold() (+64 more)

### Community 19 - "jiraBinding"
Cohesion: 0.09
Nodes (60): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+52 more)

### Community 20 - "features/commands.ts"
Cohesion: 0.14
Nodes (29): commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget() (+21 more)

### Community 21 - "MaintenanceRun"
Cohesion: 0.07
Nodes (39): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, unrelatedStoppedNightly(), PublishedPR, publishedWorkCleanedUp() (+31 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.08
Nodes (56): capabilityBlockedReviews(), latestReviews(), decidedFor(), boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector (+48 more)

### Community 23 - "knowledge/routes.ts"
Cohesion: 0.09
Nodes (29): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+21 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.05
Nodes (95): currentOutbox(), BacklogPromotionAction, WriterReads, ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate() (+87 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (97): ProjectCard, assertDeliveryMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords() (+89 more)

### Community 26 - "worker-runtime.ts"
Cohesion: 0.09
Nodes (30): pendingQuotaWriter(), candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), LessonSelection (+22 more)

### Community 27 - "project-holds.ts"
Cohesion: 0.06
Nodes (57): requeueSpentPreflight(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, deliveryHumanHeld(), incompleteDeliveryWriters(), gateRegisteredDelivery() (+49 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.04
Nodes (89): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+81 more)

### Community 29 - "coordination.ts"
Cohesion: 0.05
Nodes (59): reconcileNoticeConfirmations(), automaticPickupStatus(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+51 more)

### Community 30 - "currentAssignment"
Cohesion: 0.05
Nodes (75): currentBoundWorker(), withoutReviewAdvisories(), acceptStageResult(), openFindingsStop(), StageContext, acceptConflictRepair(), approachApplies(), observePrerequisites() (+67 more)

### Community 31 - "deploy.ts"
Cohesion: 0.12
Nodes (40): abandon(), advance(), deploy(), exclusively(), DEPLOY_STEPS, DeployFacts, append(), assertNext() (+32 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (65): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+57 more)

### Community 33 - "jira-stage.ts"
Cohesion: 0.10
Nodes (30): movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructionsFor(), REVIEW_FINDINGS_RULE, applies(), interruptedRunNote(), placeholder() (+22 more)

### Community 34 - "incidents.ts"
Cohesion: 0.09
Nodes (42): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+34 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (44): dueSlackReread(), rereadUncertainSlack(), runningRevision(), settledSlackReadback(), slackRequestSettled(), vendorReadbackConversationHistory(), deliverySlot(), withAmendmentOwnership() (+36 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (57): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), canFileGithubIssue() (+49 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "github-delivery.ts"
Cohesion: 0.06
Nodes (53): BasePreflightBoardRetry, writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+45 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (56): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, issueLines(), matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+48 more)

### Community 40 - "ref_node_util"
Cohesion: 0.08
Nodes (34): legacyRecovery(), assertRefusalBinding(), assertRefusalInputs(), candidateMatches(), Refusal, ConflictingRefusal, keepsOwnContract(), observedRefusal() (+26 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (51): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+43 more)

### Community 42 - "intent.ts"
Cohesion: 0.11
Nodes (30): implementationReplacementResolution(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+22 more)

### Community 43 - "pilot-delivery.ts"
Cohesion: 0.07
Nodes (71): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+63 more)

### Community 44 - ".transaction"
Cohesion: 0.12
Nodes (27): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+19 more)

### Community 45 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (53): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+45 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.13
Nodes (30): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+22 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.14
Nodes (25): acceptedCompletionResolution(), investigationCandidates(), investigationId(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp(), investigationFollowUps() (+17 more)

### Community 49 - "owned-artifact.ts"
Cohesion: 0.05
Nodes (65): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), acceptedCheckpointResult(), BoundedBytes, BoundedRead, byteIdentity() (+57 more)

### Community 50 - "EffectIntent"
Cohesion: 0.08
Nodes (38): FeaturePublisher, PublicationReceipt, publishFeature(), Assign, Board, Content, GitHubIssuePublisher, number() (+30 more)

### Community 51 - ".emit"
Cohesion: 0.08
Nodes (56): adoptDependabot(), ALERT_GRACE_MS, DependabotAlert, dependabotAlert(), unansweredAlerts(), updates(), closesIssue(), linkedBody() (+48 more)

### Community 52 - "Ticket"
Cohesion: 0.09
Nodes (34): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+26 more)

### Community 53 - "run.ts"
Cohesion: 0.12
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 54 - "knowledge.ts"
Cohesion: 0.07
Nodes (30): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, BRAIN_SCOPE, SUBJECT (+22 more)

### Community 55 - "ref_node_sqlite"
Cohesion: 0.11
Nodes (19): project, [projectId, jobId, ...extra], privateInventory(), readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry (+11 more)

### Community 56 - "enrollment-gate.ts"
Cohesion: 0.26
Nodes (19): featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight (+11 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.08
Nodes (45): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, failed() (+37 more)

### Community 58 - "github-calls.ts"
Cohesion: 0.08
Nodes (20): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential() (+12 more)

### Community 59 - "time-scope.ts"
Cohesion: 0.09
Nodes (43): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+35 more)

### Community 60 - "shared.ts"
Cohesion: 0.04
Nodes (77): unreplayableQuotaWriter(), placedAfter(), hasLaneEffect(), readBackLegacyLane(), Route, pendingCoveredBinding(), protectedAlertOriginal(), recognized (+69 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (46): runningRevision(), runningRevision(), DATA, ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease() (+38 more)

### Community 62 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 63 - "project-graphql.ts"
Cohesion: 0.06
Nodes (80): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), initialManualStart(), Lane (+72 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (54): createFeature(), approvedDelivery(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+46 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.11
Nodes (39): DeliverySlot, label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId (+31 more)

### Community 66 - "accessibility-sources.ts"
Cohesion: 0.14
Nodes (27): defaultPickupStatus(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding() (+19 more)

### Community 67 - "maintenance/maintenance.ts"
Cohesion: 0.09
Nodes (27): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+19 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+31 more)

### Community 69 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 70 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (36): AzureBuild, ROLE_NAMES, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+28 more)

### Community 71 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (12): CaptureRecipient, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, artifact, attemptResponse, events (+4 more)

### Community 72 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (34): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+26 more)

### Community 73 - "ref_node_path"
Cohesion: 0.07
Nodes (47): file, folder, logs, root, qualify(), removeAdoptedClone(), Ownership, reconcileScopeRepairReadback() (+39 more)

### Community 74 - "publish-metadata.ts"
Cohesion: 0.16
Nodes (21): Binding, Content, matchesAttestedWrite(), verifyAttestedPostWrite(), assertAttestedSelection(), Binding, historyBeforeWrite(), matchesBoundDescription() (+13 more)

### Community 75 - "metadata-assessment.ts"
Cohesion: 0.24
Nodes (21): retainsMetadataAdvisories(), assessPRMetadata(), captureAssessment(), originalProposal(), PRMetadataAssessmentSchema, savedMetadataAssessment(), validateSaved(), metadataClaim() (+13 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (55): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+47 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.07
Nodes (55): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+47 more)

### Community 79 - "stop-service.ts"
Cohesion: 0.18
Nodes (17): Body, DeploymentFenceState, fenceTokenDigest(), DEPLOY_PROJECT, readDeployToken(), removeDeployToken(), endDeployment(), holdFence() (+9 more)

### Community 80 - "tracking-issue.ts"
Cohesion: 0.09
Nodes (47): closure(), comment(), coveredSubjects(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue() (+39 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "own-work.ts"
Cohesion: 0.06
Nodes (53): nextAttemptAt(), finishedSubjectResolution(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT (+45 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.08
Nodes (51): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+43 more)

### Community 84 - "write-boundary.ts"
Cohesion: 0.04
Nodes (102): TRACKER_WRITE_WINDOW_MS, TrackerEffects, ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource (+94 more)

### Community 85 - "controller-runtime.ts"
Cohesion: 0.06
Nodes (42): [id, job, ...extra], project, projectData(), BackupEntry, BackupInput, BackupInventory, backupStores(), INVENTORY_FILE (+34 more)

### Community 86 - "routing.ts"
Cohesion: 0.13
Nodes (17): accountKey(), currentSubscription(), Subscription, Options, QuotaAssignment, retainQuotaRefusal(), QuotaObservations, attachments (+9 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.15
Nodes (21): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery() (+13 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.07
Nodes (22): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest(), Briefing, saveReviewBriefing() (+14 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 90 - "ServiceHealthPanel.tsx"
Cohesion: 0.13
Nodes (23): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), blockedSummary(), itAgent(), itDiagnostics() (+15 more)

### Community 91 - "indeterminate"
Cohesion: 0.10
Nodes (37): Classification, ClassifyInput, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+29 more)

### Community 92 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (21): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+13 more)

### Community 93 - "common.cjs"
Cohesion: 0.18
Nodes (23): connections(), fs, main(), path, atomicWrite(), crypto, ensureInside(), { execFileSync } (+15 more)

### Community 94 - "weekly-rollup.ts"
Cohesion: 0.13
Nodes (28): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult (+20 more)

### Community 95 - "jiraBinding"
Cohesion: 0.21
Nodes (4): contentSchema(), JiraIssuePublisher, publicationDescription(), jiraBinding()

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "holdReason"
Cohesion: 0.07
Nodes (74): approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge() (+66 more)

### Community 98 - "quota-writer-attribution.ts"
Cohesion: 0.15
Nodes (21): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+13 more)

### Community 99 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 100 - "notifications.ts"
Cohesion: 0.08
Nodes (38): channelNoticeAuthorized(), clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate (+30 more)

### Community 101 - "queue-repairs.ts"
Cohesion: 0.06
Nodes (70): AlertContext, resumeProviderReviews(), DependencyStores, observeFailedMergeChecks(), observe(), actionsRunId(), CheckJobAgreement, checkJobAgreement() (+62 more)

### Community 102 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (118): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+110 more)

### Community 103 - "service-health.ts"
Cohesion: 0.10
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+16 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 105 - "GitHubDelivery"
Cohesion: 0.12
Nodes (6): parkUnadmittedMetadata(), dispatchLeadAssessment(), GitHubDelivery, METADATA_FINDING, redispatchSavedAssessment(), redispatchableAssessment()

### Community 106 - "draft-provenance.ts"
Cohesion: 0.07
Nodes (40): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+32 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - ".getEffect"
Cohesion: 0.06
Nodes (43): NOT_LANDED_SETTLE_MS, settleNotLanded(), settleReceiptlessPromotion(), officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack() (+35 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.10
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 112 - "write-credential-scope.ts"
Cohesion: 0.16
Nodes (17): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, assertPushCredential(), Execute, assertBoundPushDestination(), digest() (+9 more)

### Community 113 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.10
Nodes (9): file, project, root, InFlightOperations, recoveryReadProject(), projectById(), deliveryTeamQueue(), Offices (+1 more)

### Community 115 - "local-config.ts"
Cohesion: 0.09
Nodes (41): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), goalEvidencePath() (+33 more)

### Community 116 - "observe-metadata-patch.ts"
Cohesion: 0.20
Nodes (16): comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource, refField() (+8 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 118 - "offices.ts"
Cohesion: 0.19
Nodes (9): ConversationRetry, reconcileConversation(), QuestionNotifications, leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), DELIVERY_CONCURRENCY (+1 more)

### Community 119 - "publish-pr.ts"
Cohesion: 0.11
Nodes (35): CARD_STATUS_QUERY, readBackOrThrow(), retryRead(), harnessStageResult(), receipt(), BoardRecoveryConflict, boardRecoveryDraft(), savedPublication() (+27 more)

### Community 120 - "original-git.ts"
Cohesion: 0.13
Nodes (41): readQuotaCandidate(), classifyMarkedCommits(), fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation (+33 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 122 - "team-conversation-pump.ts"
Cohesion: 0.09
Nodes (29): assertConversationReadback(), finishLegacyItReadback(), comparableSlackText(), finishSupersededReadback(), labelIsUrl(), projectSlackDeliveries(), coherentSendReceipt(), Receipt (+21 more)

### Community 123 - "project-settings-summary.ts"
Cohesion: 0.31
Nodes (8): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, projectSettingsSummary(), resolveProjectPolicy(), OfficeConfigProjectSettings

### Community 124 - "redact-evidence.ts"
Cohesion: 0.13
Nodes (17): mailboxFreeze(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED (+9 more)

### Community 125 - "launch-profile.ts"
Cohesion: 0.24
Nodes (8): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason, DocumentMetadata, KnowledgeDocumentText

### Community 126 - "lesson-selection.ts"
Cohesion: 0.18
Nodes (14): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), MAINTENANCE, MAX_LESSONS, normalPath() (+6 more)

### Community 127 - "sign-in-unpark.ts"
Cohesion: 0.10
Nodes (33): MAX_SIGN_IN_UNPARKS, waitingStep(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), hasPendingDelivery(), resumeAfterSignIn() (+25 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+16 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "redactEvidence"
Cohesion: 0.06
Nodes (63): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+55 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "model-routes.ts"
Cohesion: 0.17
Nodes (13): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+5 more)

### Community 134 - "engine.ts"
Cohesion: 0.06
Nodes (26): noQuotaHold, ResumeProject, enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation() (+18 more)

### Community 135 - "report-evidence.ts"
Cohesion: 0.15
Nodes (23): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+15 more)

### Community 136 - "http/commands.ts"
Cohesion: 0.10
Nodes (29): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), DiscoveryResumeInput, normalizeStatement(), configureKnowledge(), declineLessonIssue() (+21 more)

### Community 137 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 138 - "github.ts"
Cohesion: 0.08
Nodes (34): disqualifiedPlacements, initialBacklogStatus(), boardReadFailure(), refusedByRateLimit(), GitHubMonitor, responseBody(), boardStatusIdentity(), Field (+26 more)

### Community 139 - "sanitize"
Cohesion: 0.10
Nodes (33): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpIT() (+25 more)

### Community 140 - "metadata-context.ts"
Cohesion: 0.29
Nodes (11): runHarnessStage(), attestedPredecessor(), metadataAppliesToHead(), settledEarlierMetadataRepair(), dispatchedMetadataEffect(), harnessPrepare(), Binding, keys() (+3 more)

### Community 141 - "checkout-status.ts"
Cohesion: 0.20
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+2 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.18
Nodes (16): Bound, packContextFailure(), PackedContextFailure, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 143 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 144 - "project-bindings.ts"
Cohesion: 0.09
Nodes (37): IntakeView, archiveOldReports(), RETAINED_REPORTS, AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+29 more)

### Community 145 - "work.ts"
Cohesion: 0.14
Nodes (19): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+11 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 147 - "delivery-task.ts"
Cohesion: 0.24
Nodes (11): APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, suppliedInstructionsBlock(), DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+3 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 150 - "plans.cjs"
Cohesion: 0.13
Nodes (27): fs, main(), parse(), path, repoRoot(), walk(), association(), auditedDigests() (+19 more)

### Community 151 - "validate-stage.ts"
Cohesion: 0.24
Nodes (10): Execute, installDependencies(), major(), HarnessControl, withHarnessWork(), Check, harnessChecks(), harnessValidate() (+2 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.20
Nodes (16): TelemetryReport, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 153 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 154 - "digest"
Cohesion: 0.07
Nodes (48): ctoInputIdentityMatches(), ctoInputRecovered(), readBoundRecovery(), readBoundResult(), inspect(), requireDeliveryAuthority(), retiredStageClaim(), createdContentSha256() (+40 more)

### Community 155 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 156 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.22
Nodes (17): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), checkLogLimit, retainedCheckLog(), readWorkflowBinary() (+9 more)

### Community 157 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 158 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 161 - "metadata-park-words.ts"
Cohesion: 0.35
Nodes (10): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+2 more)

### Community 162 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), verifyReword() (+1 more)

### Community 163 - "github-context.ts"
Cohesion: 0.11
Nodes (44): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+36 more)

### Community 164 - "ownedPath"
Cohesion: 0.08
Nodes (43): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), assessOriginal() (+35 more)

### Community 165 - "pr-body.ts"
Cohesion: 0.29
Nodes (9): commitlintRejection(), developerPRContent(), Execute, lintPRContent(), officePRContent(), parseDeveloperPR(), PRContent, prContent() (+1 more)

### Community 166 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (34): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+26 more)

### Community 167 - "workflow-log/assignment.ts"
Cohesion: 0.38
Nodes (9): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), workflowLogExcerpts(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt() (+1 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "audit.ts"
Cohesion: 0.08
Nodes (45): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+37 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "time-readback.ts"
Cohesion: 0.26
Nodes (7): Read, TimeLedger, missedSinceVerified(), Readback, READBACK_INTERVAL_MS, readBackTime(), SETTLE_MS

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 175 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 176 - "sealed-source-capture.ts"
Cohesion: 0.29
Nodes (9): cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed (+1 more)

### Community 177 - "spawn-command.ts"
Cohesion: 0.11
Nodes (27): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), At (+19 more)

### Community 178 - "CommandFailure"
Cohesion: 0.27
Nodes (7): CommandFailure, PickupSelectionWait, recheckAccount(), requireCurrentQuota(), selectionWait(), selectQuotaAssignment(), QuotaWait

### Community 179 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 180 - "vendor-finding.ts"
Cohesion: 0.38
Nodes (6): normalized(), text, vendorFinding, VendorFinding, vendorIssueDraft(), vendorIssueEvidence()

### Community 181 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 182 - "vendor-readback-action.ts"
Cohesion: 0.07
Nodes (55): ProducedIssue, hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter (+47 more)

### Community 183 - "propose-improvements.ts"
Cohesion: 0.54
Nodes (6): distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementDigest(), proposeImprovements()

### Community 184 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (42): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+34 more)

### Community 185 - "ref_zod"
Cohesion: 0.33
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 186 - "brain-maintenance.ts"
Cohesion: 0.12
Nodes (21): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+13 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 189 - "review-advisories.ts"
Cohesion: 0.53
Nodes (5): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed

### Community 190 - "effect.ts"
Cohesion: 0.12
Nodes (27): recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot() (+19 more)

### Community 191 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "workflow-log/capture.ts"
Cohesion: 0.11
Nodes (28): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+20 more)

### Community 194 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 195 - "restart-writer.ts"
Cohesion: 0.11
Nodes (38): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+30 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 198 - "transport.ts"
Cohesion: 0.22
Nodes (9): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, descriptorEnd(), validExtraFields(), workflowZipEntries() (+1 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 221 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

## Knowledge Gaps
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `owner-merged-stopped.ts`, `.activeClaims`, `metadata-admission.ts`, `covered-alert/observe.ts`, `OfficeSnapshot`, `HistoryRefusal`, `agents.ts`, `assignments.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `activeEffectId`, `workKey`, `decide-review.ts`, `goal-reporting.ts`, `index.ts`, `ref_node_crypto`, `jiraBinding`, `features/commands.ts`, `MaintenanceRun`, `knowledge/routes.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `worker-runtime.ts`, `project-holds.ts`, `scheduled-captures.ts`, `coordination.ts`, `currentAssignment`, `jira-stage.ts`, `scheduled-work.ts`, `blocker-followups.ts`, `github-delivery.ts`, `source-review-evidence.ts`, `ref_node_util`, `pr-observation-graphql.ts`, `intent.ts`, `pilot-delivery.ts`, `.transaction`, `cms-handoff/capture.ts`, `investigations/ledger.ts`, `owned-artifact.ts`, `EffectIntent`, `.emit`, `Ticket`, `run.ts`, `knowledge.ts`, `ref_node_sqlite`, `enrollment-gate.ts`, `time-scope.ts`, `provider-observation.ts`, `project-graphql.ts`, `scheduled-captures.ts`, `accessibility-sources.ts`, `maintenance/maintenance.ts`, `record-trigger.ts`, `ticket-evidence.ts`, `ref_node_path`, `publish-metadata.ts`, `trial-comment.ts`, `jira-time.ts`, `tracking-issue.ts`, `own-work.ts`, `marker-correction.ts`, `write-boundary.ts`, `controller-runtime.ts`, `routing.ts`, `it-specialist.ts`, `daily-cto.ts`, `scheduler.ts`, `ServiceHealthPanel.tsx`, `indeterminate`, `goal-reviews.ts`, `weekly-rollup.ts`, `jiraBinding`, `holdReason`, `follow-production.ts`, `notifications.ts`, `queue-repairs.ts`, `assignment-poll.ts`, `GitHubDelivery`, `draft-provenance.ts`, `.getEffect`, `session-bridge.ts`, `write-credential-scope.ts`, `session-context-client.ts`, `observe-metadata-patch.ts`, `offices.ts`, `publish-pr.ts`, `original-git.ts`, `team-conversation-pump.ts`, `lesson-selection.ts`, `sign-in-unpark.ts`, `cost-ledger.ts`, `redactEvidence`, `session-bridge.ts`, `engine.ts`, `http/commands.ts`, `github.ts`, `sanitize`, `metadata-context.ts`, `project-bindings.ts`, `delivery-task.ts`, `digest`, `readiness/failed-check-diagnosis.ts`, `source-review-boundary.ts`, `github-context.ts`, `ownedPath`, `pr-body.ts`, `cms-handoff/ledger.ts`, `workflow-log/assignment.ts`, `time-readback.ts`, `vendor-readback-action.ts`, `propose-improvements.ts`, `judge-resumes.ts`, `brain-maintenance.ts`, `review-advisories.ts`, `effect.ts`, `workflow-log/capture.ts`, `restart-writer.ts`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `.activeClaims` be split into smaller, more focused modules?**
  _Cohesion score 0.04329159212880143 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `owner-merged-stopped.ts`, `.activeClaims`, `metadata-admission.ts`, `covered-alert/observe.ts`, `OfficeSnapshot`, `HistoryRefusal`, `OfficeSnapshot`, `run-retrospective.ts`, `activeEffectId`, `metadata-context.ts`, `workKey`, `decide-review.ts`, `goal-reporting.ts`, `officeTime`, `ref_node_crypto`, `delivery-task.ts`, `stopped-record.ts`, `validate-stage.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `worker-runtime.ts`, `digest`, `project-holds.ts`, `coordination.ts`, `currentAssignment`, `readiness/failed-check-diagnosis.ts`, `conflict-refresh-budget.ts`, `github-context.ts`, `ownedPath`, `pr-body.ts`, `github-delivery.ts`, `workflow-log/assignment.ts`, `ref_node_util`, `scheduled-work.ts`, `pilot-delivery.ts`, `.emit`, `enrollment-gate.ts`, `call-scope.ts`, `review-advisories.ts`, `effect.ts`, `project-graphql.ts`, `workflow-log/capture.ts`, `restart-writer.ts`, `record-trigger.ts`, `ref_node_path`, `publish-metadata.ts`, `metadata-assessment.ts`, `recovery-read-scope.ts`, `trial-comment.ts`, `tracking-issue.ts`, `marker-correction.ts`, `routing.ts`, `it-specialist.ts`, `scheduler.ts`, `holdReason`, `notifications.ts`, `queue-repairs.ts`, `assignment-poll.ts`, `GitHubDelivery`, `draft-provenance.ts`, `.getEffect`, `publish-pr.ts`, `original-git.ts`, `sign-in-unpark.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `covered-alert/observe.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12222222222222222 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `scheduled-captures.ts` to `cost-ledger.ts`, `.activeClaims`, `redactEvidence`, `session-bridge.ts`, `engine.ts`, `agents.ts`, `http/commands.ts`, `activeEffectId`, `github.ts`, `project-bindings.ts`, `index.ts`, `ref_node_crypto`, `jiraBinding`, `MaintenanceRun`, `validate-stage.ts`, `knowledge/routes.ts`, `digest`, `worker-runtime.ts`, `coordination.ts`, `currentAssignment`, `CommandRegistry`, `github-context.ts`, `pr-body.ts`, `github-delivery.ts`, `cms-handoff/ledger.ts`, `source-review-evidence.ts`, `intent.ts`, `pilot-delivery.ts`, `time-readback.ts`, `incidents/routes.ts`, `deploy-command.ts`, `cms-handoff/capture.ts`, `EffectIntent`, `Ticket`, `vendor-readback-action.ts`, `call-scope.ts`, `brain-maintenance.ts`, `time-scope.ts`, `shared.ts`, `deploy-plan.ts`, `effect.ts`, `project-graphql.ts`, `provider-observation.ts`, `accessibility-sources.ts`, `restart-writer.ts`, `maintenance/maintenance.ts`, `source-scan-archive.ts`, `ticket-evidence.ts`, `ref_node_path`, `jira-time.ts`, `stop-service.ts`, `tracking-issue.ts`, `write-boundary.ts`, `controller-runtime.ts`, `routing.ts`, `weekly-rollup.ts`, `jiraBinding`, `holdReason`, `notifications.ts`, `service-health.ts`, `draft-provenance.ts`, `.getEffect`, `session-bridge.ts`, `publish-pr.ts`, `original-git.ts`, `redact-evidence.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `OfficeSnapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.04516129032258064 - nodes in this community are weakly interconnected._
- **Should `HistoryRefusal` be split into smaller, more focused modules?**
  _Cohesion score 0.07468354430379746 - nodes in this community are weakly interconnected._