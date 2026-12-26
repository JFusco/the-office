# Graph Report - the-office  (2026-12-26)

## Corpus Check
- 2030 files · ~916,430 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11160 nodes · 52513 edges · 225 communities (217 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1510 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ba7ce5ce`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- jira-stage.ts
- accept-stage-result.ts
- TicketJob
- officeTime
- StageResult
- board-preflight.ts
- github-delivery.ts
- index.tsx
- resume-arrivals.ts
- wiki-observation.ts
- run-retrospective.ts
- it-request.ts
- OfficeSnapshot
- App.tsx
- delivery-retry.ts
- ticket-stage-runner.ts
- sanitize
- .activeClaims
- metadata-recheck-cards.ts
- assignment-poll.ts
- MapView.tsx
- handsOff
- retire-backlogged.ts
- display-check.ts
- ref_node_fs
- MapView.tsx
- source-review-evidence.ts
- judge-resumes.ts
- .save
- observed.ts
- trial-pr-edit.ts
- OfficeProject
- activeEffectId
- ref_zod
- review-dependencies.ts
- local-config.ts
- conversations/conversations.ts
- agents.ts
- conversations/conversations.ts
- jira-azure/workflow.ts
- source-scan-archive.ts
- route-activation.ts
- retrospective-subject.ts
- digest
- link-draft-issue.ts
- index.ts
- brain/brain-maintenance.ts
- write-boundary.ts
- retirement-hold.ts
- deploy.ts
- observe-github-merges.ts
- cms-handoff/capture.ts
- credential-spans.ts
- stopped-record.ts
- rate-limit-samples.ts
- pilot-delivery.ts
- blocker-followups.ts
- ref_node_crypto
- metadata-context.ts
- admit-improvement.ts
- scheduled-captures.ts
- incidents.ts
- tracking-issue.ts
- call-scope.ts
- telemetry/subscription/boundary.ts
- prompts/conversations.ts
- HistoryRefusal
- it-specialist.ts
- transition-readback.ts
- state-parts.ts
- Store
- pr-observation-graphql.ts
- owner-merged-stopped.ts
- SectionTitle
- github.ts
- archive-plan.cjs
- marker-correction.ts
- source-review-evidence.ts
- incidents/routes.ts
- quota-writer-attribution.ts
- expired-refusal.ts
- change-scope.ts
- investigations/ledger.ts
- RecoveryReadEvidence
- checkedProjectKey
- weekly-rollup.ts
- goal-reviews.ts
- pre-tool-vendor-readback.ts
- source-review-boundary.ts
- projects.ts
- shared.ts
- TelemetryPanel.tsx
- jiraBinding
- deploy-plan.ts
- run.ts
- features.ts
- promotion-pr.ts
- worker-runtime.ts
- admit.ts
- covered-alert/observe.ts
- accessibility-sources.ts
- own-work.ts
- ticket-evidence.ts
- delivery-task.ts
- hours-history.ts
- outbox.ts
- recovery-read-scope.ts
- scan.ts
- supersedingDelivery
- source-scan-archive.ts
- security.ts
- daily-cto.ts
- provider-observation.ts
- session-bridge.ts
- controller-runtime.ts
- cms-handoff/ledger.ts
- indeterminate
- admit.ts
- scheduler.ts
- sign-in-unpark.ts
- readiness/failed-check-diagnosis.ts
- process.ts
- session-context-client.ts
- publish-refresh.cjs
- model-launches/inventory.ts
- merge-wiki-sync.cjs
- .getEffect
- restart-writer.ts
- call-ledger.ts
- original-git.ts
- proof-comment.ts
- .emit
- project-graphql.ts
- telemetry/report.ts
- jira-time.ts
- scoped-reads.ts
- service-health.ts
- transport.ts
- cost-ledger.ts
- GitHubDelivery
- session-context-client.ts
- github-calls.ts
- EffectIntent
- exercise.cjs
- resume-control.ts
- writer-admission.ts
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- draft-provenance.ts
- poll-timings.ts
- retired-completion.ts
- .transaction
- admit-repair-waits.ts
- dependencies.ts
- recorded-gh-command.ts
- owned-artifact.ts
- cto-collector.ts
- plans.cjs
- coordination.ts
- failed-check-execution.ts
- work.ts
- useOfficePreferences.ts
- offices.ts
- bot-redo/request.ts
- historical-link-edit.ts
- command-registry.ts
- session-scope.ts
- common.cjs
- windowFor
- source-review-boundary.ts
- validTicket
- record-push.ts
- accounted-write.ts
- jira-to-do.ts
- .read
- unit-test-scope.mjs
- admit.ts
- ref_node_child_process
- workflow-audit/audit.ts
- jira-attempts.ts
- DeploymentFence
- retired-links.cjs
- LessonReviewState.tsx
- assignment-prompt.ts
- packed-consumer-pnpm.ts
- QAResultsCard.tsx
- session-coverage.ts
- session-inventory-worker.ts
- release-marker-policy.ts
- restoreInPlace
- failed-native-files.ts
- run-accounting.ts
- result.ts
- move-aside.ts
- resolve-recipient.ts
- reuse-quality.mjs
- maintenance/maintenance.ts
- action-maintenance.ts
- office-authors.ts
- retire-bot-closed-pr.ts
- retired-links.cjs
- qa-plan-retry.ts
- npm-proof.ts
- create-candidate.ts
- incident-command.ts
- knowledge.ts
- harness-parked-card.ts
- wait-idle.ts
- excerpts.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- plan-competition.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- reuse-quality.mjs
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 776 edges
2. `TicketJob` - 468 edges
3. `digest()` - 405 edges
4. `GitHubDelivery` - 252 edges
5. `command()` - 219 edges
6. `holdReason()` - 200 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 170 edges
9. `StageResult` - 158 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `LessonBrainOverlap` --references--> `Lesson`  [EXTRACTED]
  server/knowledge/lesson-brain-audit.ts → src/contracts/knowledge.ts
- `DeliverySlot` --references--> `Role`  [EXTRACTED]
  server/office/projects.ts → src/shared.ts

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
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (225 total, 8 thin omitted)

### Community 0 - "jira-stage.ts"
Cohesion: 0.06
Nodes (66): jiraChatPrompt(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope() (+58 more)

### Community 1 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (79): currentBoundWorker(), OPEN_FINDINGS_STOP, withoutReviewAdvisories(), assertRefusalInputs(), acceptStageResult(), openFindingsStop(), StageContext, approachApplies() (+71 more)

### Community 2 - "TicketJob"
Cohesion: 0.04
Nodes (140): readBoundRecovery(), readBoundResult(), inspect(), unsettledFor(), assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), placedAfter() (+132 more)

### Community 3 - "officeTime"
Cohesion: 0.08
Nodes (59): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, Conversation() (+51 more)

### Community 4 - "StageResult"
Cohesion: 0.06
Nodes (103): recoverCompletedQuota(), reviewedImplementer(), DECISION_KINDS, needsDecision(), RefusalPickupParkFailure, assertRecoveredImplementationApproach(), recordJobApproach(), quotaWriterReview() (+95 more)

### Community 5 - "board-preflight.ts"
Cohesion: 0.09
Nodes (61): hasOrdinaryLaneWrite(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed() (+53 more)

### Community 6 - "github-delivery.ts"
Cohesion: 0.03
Nodes (178): BasePreflightBoardRetry, assertNoModelFallback(), file, run, runs, safeComparison(), sha, time (+170 more)

### Community 7 - "index.tsx"
Cohesion: 0.05
Nodes (109): knowledgeOutbox(), filingGap(), lessonDecisionState(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST, LessonDecision (+101 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (73): canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+65 more)

### Community 9 - "wiki-observation.ts"
Cohesion: 0.11
Nodes (25): commit(), positiveProviderId(), workflowComparison(), corroborationSource(), eligible(), observeDeliveryMethods(), qualityDefinitions, wikiRepair (+17 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (117): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), Origin, prepareSuggestion() (+109 more)

### Community 11 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 12 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (91): writerOutbox(), WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction(), savedAction() (+83 more)

### Community 13 - "App.tsx"
Cohesion: 0.05
Nodes (74): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), lessonsView(), LessonsView() (+66 more)

### Community 14 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (75): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+67 more)

### Community 15 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (55): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+47 more)

### Community 16 - "sanitize"
Cohesion: 0.07
Nodes (87): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+79 more)

### Community 17 - ".activeClaims"
Cohesion: 0.05
Nodes (61): guard(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+53 more)

### Community 18 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (95): effectIdGuard(), assertMayMutate(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), effectiveParkPickup() (+87 more)

### Community 19 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (52): cleanupDeliveryScratch(), cleanupDue(), retryCandidateCleanup(), promotionEffects(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+44 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.03
Nodes (99): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+91 more)

### Community 21 - "handsOff"
Cohesion: 0.05
Nodes (102): refreshBacklogPromotionOutbox(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, deliveryIntakeBlocker(), handsOff() (+94 more)

### Community 22 - "retire-backlogged.ts"
Cohesion: 0.19
Nodes (17): initialBacklog(), recordCandidateCleanup(), CandidateRemoval, notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), needsReconciliation() (+9 more)

### Community 23 - "display-check.ts"
Cohesion: 0.05
Nodes (90): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+82 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (56): INVENTORY_FILE, deployLockPath(), writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document (+48 more)

### Community 25 - "MapView.tsx"
Cohesion: 0.07
Nodes (51): PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number(), same() (+43 more)

### Community 26 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (61): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), readRetainedSource(), IssueEvidence (+53 more)

### Community 27 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (52): dismissalLapse(), invalidateDismissals(), PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded (+44 more)

### Community 28 - ".save"
Cohesion: 0.10
Nodes (58): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection() (+50 more)

### Community 29 - "observed.ts"
Cohesion: 0.06
Nodes (58): DeclaredReviewInput, writerHandoffSchema, AssignmentHints, assignmentQuery(), common, problems, products, relevantNote() (+50 more)

### Community 30 - "trial-pr-edit.ts"
Cohesion: 0.07
Nodes (72): ProofComment, QualifyEntry, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket (+64 more)

### Community 31 - "OfficeProject"
Cohesion: 0.08
Nodes (47): IntakeView, archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs() (+39 more)

### Community 32 - "activeEffectId"
Cohesion: 0.07
Nodes (57): hasLaneEffect(), readBackLegacyLane(), Route, activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard() (+49 more)

### Community 33 - "ref_zod"
Cohesion: 0.07
Nodes (59): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+51 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (66): privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+58 more)

### Community 35 - "local-config.ts"
Cohesion: 0.07
Nodes (45): AlertContext, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, ReviewStart, covered() (+37 more)

### Community 36 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (36): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+28 more)

### Community 37 - "agents.ts"
Cohesion: 0.04
Nodes (66): followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT (+58 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (65): outboxSummary(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+57 more)

### Community 39 - "jira-azure/workflow.ts"
Cohesion: 0.12
Nodes (30): removeAdoptedClone(), namedRepairIds(), Check, unresolvedVerification(), Ownership, scopeRepairRequestResolved(), adoptedReviewCandidate(), ciCheckout() (+22 more)

### Community 40 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (22): CaptureRecipient, cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+14 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.08
Nodes (57): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+49 more)

### Community 42 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (49): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), guidanceExcerpt(), clip() (+41 more)

### Community 43 - "digest"
Cohesion: 0.02
Nodes (288): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), assessOriginal() (+280 more)

### Community 44 - "link-draft-issue.ts"
Cohesion: 0.10
Nodes (39): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), runHarnessStage(), harnessStageResult(), receipt(), harnessChecks() (+31 more)

### Community 45 - "index.ts"
Cohesion: 0.05
Nodes (61): alertScanHealth(), resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+53 more)

### Community 46 - "brain/brain-maintenance.ts"
Cohesion: 0.12
Nodes (16): GitHubOperations, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, closeNativeRefresh(), fingerprint(), brainResultStop(), GateMark (+8 more)

### Community 47 - "write-boundary.ts"
Cohesion: 0.07
Nodes (34): appJwt(), base64url(), signingKey(), AppKeySource, AppReadiness, serviceAppPrincipals, appCredential(), GitHubIdentityRuntime (+26 more)

### Community 48 - "retirement-hold.ts"
Cohesion: 0.16
Nodes (26): pendingCoveredBinding(), deliveryHumanHeld(), subjectEffects(), originalAlertClaimRows(), clearPlanningOwner(), protectedPlanning(), alternatePublication(), closedPublication() (+18 more)

### Community 49 - "deploy.ts"
Cohesion: 0.09
Nodes (47): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+39 more)

### Community 50 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 51 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.09
Nodes (48): deliveryRetryDecisions(), attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), expectedWait(), fingerprint(), FailedMailCheck (+40 more)

### Community 54 - "rate-limit-samples.ts"
Cohesion: 0.14
Nodes (13): WriteCredential, credentialOptions(), currentWriteCredential(), scope, withWriteCredential(), iso(), of(), RateLimitSamples (+5 more)

### Community 55 - "pilot-delivery.ts"
Cohesion: 0.10
Nodes (71): automaticPickupStatus(), createFeature(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval() (+63 more)

### Community 56 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+45 more)

### Community 57 - "ref_node_crypto"
Cohesion: 0.06
Nodes (103): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), helperTelemetry() (+95 more)

### Community 58 - "metadata-context.ts"
Cohesion: 0.05
Nodes (123): Execute, installDependencies(), major(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId() (+115 more)

### Community 59 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (87): bindingOf(), executeGitHubWrite(), newWriter(), selectGitHubWriter(), verifiedOperator(), writerRefused(), writerSuccessor(), initiativePolicy (+79 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (54): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), stoppedDeliveryTitle(), gateRegisteredDelivery() (+46 more)

### Community 61 - "incidents.ts"
Cohesion: 0.10
Nodes (38): ObservedIncident, ObservedSubject, digest(), incidentId(), details(), planSync(), Provenance, retainedSubjectKeys() (+30 more)

### Community 62 - "tracking-issue.ts"
Cohesion: 0.11
Nodes (38): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+30 more)

### Community 63 - "call-scope.ts"
Cohesion: 0.08
Nodes (46): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+38 more)

### Community 64 - "telemetry/subscription/boundary.ts"
Cohesion: 0.07
Nodes (52): examples(), rehearsal(), replayTime, trace(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES (+44 more)

### Community 65 - "prompts/conversations.ts"
Cohesion: 0.07
Nodes (32): ctoChatPrompt(), itChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, runsInPrimaryCheckout(), stagePrompt(), StagePromptInput (+24 more)

### Community 66 - "HistoryRefusal"
Cohesion: 0.07
Nodes (55): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+47 more)

### Community 67 - "it-specialist.ts"
Cohesion: 0.13
Nodes (22): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+14 more)

### Community 68 - "transition-readback.ts"
Cohesion: 0.11
Nodes (30): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+22 more)

### Community 69 - "state-parts.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+28 more)

### Community 70 - "Store"
Cohesion: 0.03
Nodes (45): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), GitHubFeaturePublisher, JiraFeaturePublisher, ResumeProject (+37 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (53): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), ObservedPR (+45 more)

### Community 72 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (19): mergedByOwner(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet(), settle() (+11 more)

### Community 73 - "SectionTitle"
Cohesion: 0.05
Nodes (106): TeamView, GoalProgress, officeDate(), checkpointWorkHistory(), runStatusLabels, SendMessage, isLessonDecision(), outboxStop() (+98 more)

### Community 74 - "github.ts"
Cohesion: 0.10
Nodes (27): GitHubMonitor, responseBody(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp() (+19 more)

### Community 75 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 76 - "marker-correction.ts"
Cohesion: 0.07
Nodes (66): CheckoutMismatch, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+58 more)

### Community 77 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (47): read(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain (+39 more)

### Community 78 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (60): actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+52 more)

### Community 79 - "quota-writer-attribution.ts"
Cohesion: 0.10
Nodes (31): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, codexHome(), createdAt(), dayDirs() (+23 more)

### Community 80 - "expired-refusal.ts"
Cohesion: 0.14
Nodes (28): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+20 more)

### Community 81 - "change-scope.ts"
Cohesion: 0.12
Nodes (30): ApproachSchema, heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+22 more)

### Community 82 - "investigations/ledger.ts"
Cohesion: 0.12
Nodes (33): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+25 more)

### Community 84 - "checkedProjectKey"
Cohesion: 0.05
Nodes (106): assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy(), coverageGuidance(), coverageInputs(), knowledgeSnapshot() (+98 more)

### Community 85 - "weekly-rollup.ts"
Cohesion: 0.14
Nodes (19): deliveryMetrics(), median(), RollupResult, retryDelay(), lastFriday(), ROLLUP_HISTORY, rollupDue(), RollupHooks (+11 more)

### Community 86 - "goal-reviews.ts"
Cohesion: 0.10
Nodes (26): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+18 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.08
Nodes (49): vendorRetrospective(), historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+41 more)

### Community 88 - "source-review-boundary.ts"
Cohesion: 0.20
Nodes (17): sourceGap, sourceMarker, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory (+9 more)

### Community 89 - "projects.ts"
Cohesion: 0.08
Nodes (40): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DATA, LEGACY_JIRA_CONNECTION, file (+32 more)

### Community 90 - "shared.ts"
Cohesion: 0.05
Nodes (74): OwnerStepItem, assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), jiraQueueProgress(), nextStage() (+66 more)

### Community 91 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (41): args, build, buildDisplay, confirmed, LiveAnchor, AzureBuild, BreakdownTable(), CostBar() (+33 more)

### Community 92 - "jiraBinding"
Cohesion: 0.14
Nodes (12): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+4 more)

### Community 93 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (47): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+39 more)

### Community 94 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 95 - "features.ts"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (38): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+30 more)

### Community 97 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (54): candidateWorkspaceEnvironment(), withHarnessWork(), suppliedInstructionsCodexArguments(), LOCAL_BINDINGS, labels, toolActivity(), workerActivity(), checkDirectory() (+46 more)

### Community 98 - "admit.ts"
Cohesion: 0.11
Nodes (33): beginAttempt(), completed(), Approach, caseIds(), cases, CaseSet, excerpts, harderCases (+25 more)

### Community 99 - "covered-alert/observe.ts"
Cohesion: 0.11
Nodes (39): [id, job, ...extra], project, OwnerCloseoutBoard, coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), CoveringPull (+31 more)

### Community 100 - "accessibility-sources.ts"
Cohesion: 0.13
Nodes (28): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields (+20 more)

### Community 101 - "own-work.ts"
Cohesion: 0.12
Nodes (25): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses() (+17 more)

### Community 102 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (33): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+25 more)

### Community 103 - "delivery-task.ts"
Cohesion: 0.13
Nodes (20): scratchInstructions(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, Execute, readSuppliedInstructions(), SUPPLIED_INSTRUCTIONS_LIMIT, SuppliedInstructions (+12 more)

### Community 104 - "hours-history.ts"
Cohesion: 0.08
Nodes (41): OPERATOR_LOGIN, Finding, Attempt, spentHours(), Project, Registry, ticketNumber(), correctedPublication() (+33 more)

### Community 105 - "outbox.ts"
Cohesion: 0.07
Nodes (52): capabilityBlockedReviews(), latestReviews(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+44 more)

### Community 106 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (40): openPullInventory(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal (+32 more)

### Community 107 - "scan.ts"
Cohesion: 0.06
Nodes (83): jsonText(), Source, workResults(), safeOrigin(), Checks, ChecksForHead, labels, Observation (+75 more)

### Community 108 - "supersedingDelivery"
Cohesion: 0.17
Nodes (17): finishLegacyItReadback(), decisionHistory(), finishSupersededReadback(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement() (+9 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 110 - "security.ts"
Cohesion: 0.04
Nodes (85): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+77 more)

### Community 111 - "daily-cto.ts"
Cohesion: 0.11
Nodes (17): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), dailyReviewDate(), reviewWeekday() (+9 more)

### Community 112 - "provider-observation.ts"
Cohesion: 0.14
Nodes (24): followProduction(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+16 more)

### Community 113 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 114 - "controller-runtime.ts"
Cohesion: 0.11
Nodes (17): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive() (+9 more)

### Community 115 - "cms-handoff/ledger.ts"
Cohesion: 0.08
Nodes (39): cmsHandoffCommand(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant (+31 more)

### Community 116 - "indeterminate"
Cohesion: 0.10
Nodes (34): Classification, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+26 more)

### Community 117 - "admit.ts"
Cohesion: 0.11
Nodes (38): NOT_LANDED_SETTLE_MS, costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+30 more)

### Community 118 - "scheduler.ts"
Cohesion: 0.17
Nodes (15): OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+7 more)

### Community 119 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (18): MAX_SIGN_IN_UNPARKS, waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 120 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.16
Nodes (22): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+14 more)

### Community 121 - "process.ts"
Cohesion: 0.09
Nodes (32): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), At (+24 more)

### Community 122 - "session-context-client.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 123 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 124 - "model-launches/inventory.ts"
Cohesion: 0.11
Nodes (24): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+16 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 126 - ".getEffect"
Cohesion: 0.04
Nodes (57): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+49 more)

### Community 127 - "restart-writer.ts"
Cohesion: 0.13
Nodes (27): unreplayableQuotaWriter(), writerRestartInstruction(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds() (+19 more)

### Community 128 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 129 - "original-git.ts"
Cohesion: 0.13
Nodes (38): fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+30 more)

### Community 130 - "proof-comment.ts"
Cohesion: 0.33
Nodes (14): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+6 more)

### Community 131 - ".emit"
Cohesion: 0.06
Nodes (70): Execute, coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue() (+62 more)

### Community 132 - "project-graphql.ts"
Cohesion: 0.06
Nodes (88): basePreflightLane(), resumeBasePreflightBoard(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+80 more)

### Community 133 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 134 - "jira-time.ts"
Cohesion: 0.09
Nodes (42): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+34 more)

### Community 135 - "scoped-reads.ts"
Cohesion: 0.24
Nodes (10): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+2 more)

### Community 136 - "service-health.ts"
Cohesion: 0.10
Nodes (24): legacyPRInventoryCountError, ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers (+16 more)

### Community 137 - "transport.ts"
Cohesion: 0.08
Nodes (36): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile() (+28 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 139 - "GitHubDelivery"
Cohesion: 0.04
Nodes (72): configureNotices(), recoverCTOInput(), GitHubDelivery, effectId, input, queueAttestedMetadataReview(), sha256, verifyOriginalLead() (+64 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 141 - "github-calls.ts"
Cohesion: 0.30
Nodes (5): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, QuotaGovernor

### Community 142 - "EffectIntent"
Cohesion: 0.21
Nodes (17): CommentReceipt, botEditor(), comparePatchHistory(), matchesPatchTarget(), Write, editQualification(), isFirstAppEdit(), AppTrialResult (+9 more)

### Community 143 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 144 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 145 - "writer-admission.ts"
Cohesion: 0.17
Nodes (29): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+21 more)

### Community 146 - "routing.cjs"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+7 more)

### Community 150 - "draft-provenance.ts"
Cohesion: 0.19
Nodes (18): maintenanceVerifiedDraft(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need() (+10 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 152 - "retired-completion.ts"
Cohesion: 0.11
Nodes (25): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+17 more)

### Community 153 - ".transaction"
Cohesion: 0.07
Nodes (58): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+50 more)

### Community 154 - "admit-repair-waits.ts"
Cohesion: 0.22
Nodes (13): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+5 more)

### Community 155 - "dependencies.ts"
Cohesion: 0.29
Nodes (10): assertRefusalBinding(), candidateMatches(), Refusal, dependencyEligibility(), DependencyStores, PrerequisiteSchema, PrerequisitesSchema, dependencyKey() (+2 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 157 - "owned-artifact.ts"
Cohesion: 0.18
Nodes (18): BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), contractCli(), Category (+10 more)

### Community 158 - "cto-collector.ts"
Cohesion: 0.20
Nodes (17): leadershipContext(), knowledgeEntries(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+9 more)

### Community 159 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 160 - "coordination.ts"
Cohesion: 0.05
Nodes (46): reconcileNoticeConfirmations(), savePickup(), compatible(), dependencyCompletionKey(), issueKey(), observePrerequisites(), validatePrerequisites(), captureDeliveryFailures() (+38 more)

### Community 161 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 162 - "work.ts"
Cohesion: 0.07
Nodes (47): decidedFor(), StopFacts, LANES, effectiveCause(), REPLACED, failed(), handedBack(), includes() (+39 more)

### Community 163 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 164 - "offices.ts"
Cohesion: 0.05
Nodes (34): ConversationRetry, reconcileConversation(), QuestionNotifications, connectInitiative(), expireLessons(), expiring(), graduateLessons(), graduating() (+26 more)

### Community 165 - "bot-redo/request.ts"
Cohesion: 0.15
Nodes (34): observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo() (+26 more)

### Community 166 - "historical-link-edit.ts"
Cohesion: 0.20
Nodes (8): account, answer, Binding, edit, event, id, oid, push

### Community 167 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 168 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 169 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 170 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 171 - "source-review-boundary.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 172 - "validTicket"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 173 - "record-push.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 174 - "accounted-write.ts"
Cohesion: 0.14
Nodes (22): maintenanceCandidate(), accountedWrite(), publishedHead(), sha(), admittedOwners(), REBASE, rebaseArgs(), rebaseComment() (+14 more)

### Community 175 - "jira-to-do.ts"
Cohesion: 0.19
Nodes (18): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail(), drainMail() (+10 more)

### Community 177 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 178 - "admit.ts"
Cohesion: 0.11
Nodes (33): controller, messages, Provider, account(), codexRevision(), emailAddress, expiration(), admit() (+25 more)

### Community 179 - "ref_node_child_process"
Cohesion: 0.13
Nodes (10): file, folder, logs, root, { basename }, result, { spawnSync }, { execFileSync } (+2 more)

### Community 180 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (45): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+37 more)

### Community 181 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+1 more)

### Community 182 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceGateContext

### Community 183 - "retired-links.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 184 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 185 - "assignment-prompt.ts"
Cohesion: 0.15
Nodes (18): concernsInvestigation(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), contextPacket() (+10 more)

### Community 187 - "QAResultsCard.tsx"
Cohesion: 0.40
Nodes (7): qaResultChanges(), QA_STAGES, qaResults(), qaStatus(), artifact(), QAResultsCard(), Report()

### Community 188 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): DesktopSessions, scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained()

### Community 189 - "session-inventory-worker.ts"
Cohesion: 0.29
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 192 - "failed-native-files.ts"
Cohesion: 0.07
Nodes (31): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, projectById(), author (+23 more)

### Community 193 - "run-accounting.ts"
Cohesion: 0.06
Nodes (52): BoundedRead, backfillClaudeCost(), CompletionReader, CodexRollout, HELPER_STDOUT_MAX_BYTES, helperAccounting(), CacheWriteDuration, CODEX_ROWS (+44 more)

### Community 194 - "result.ts"
Cohesion: 0.12
Nodes (28): exitFailure(), MONTHS, providerLimit(), claudeRefusalAssistant(), claudeResult(), codexRefusal(), Event, outcome() (+20 more)

### Community 195 - "move-aside.ts"
Cohesion: 0.22
Nodes (19): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+11 more)

### Community 196 - "resolve-recipient.ts"
Cohesion: 0.22
Nodes (12): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+4 more)

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 198 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (34): qualify(), maintenancePolicies(), captureMaintenanceStep(), CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+26 more)

### Community 199 - "action-maintenance.ts"
Cohesion: 0.60
Nodes (3): ActionFact, harperReviewed(), maintenanceAction()

### Community 200 - "office-authors.ts"
Cohesion: 0.10
Nodes (27): harnessMergeAttempted(), mergeEffects(), officeMerge(), KeychainKeySource, Execute, keychainKeySource(), bound, githubIdentity() (+19 more)

### Community 201 - "retire-bot-closed-pr.ts"
Cohesion: 0.22
Nodes (19): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES (+11 more)

### Community 202 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 204 - "npm-proof.ts"
Cohesion: 0.33
Nodes (3): Fetch, NpmPublication, statementSchema

### Community 205 - "create-candidate.ts"
Cohesion: 0.43
Nodes (6): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate()

### Community 206 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 207 - "knowledge.ts"
Cohesion: 0.09
Nodes (26): brainMaintenance(), PUBLICATION_EVIDENCE, learningMetrics(), learningSignals(), CheckedMethod, Input, BRAIN_SCOPE, retired() (+18 more)

### Community 208 - "harness-parked-card.ts"
Cohesion: 0.60
Nodes (4): BLOCK, harnessBlockMove(), harnessParkedCard(), noted()

### Community 209 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 210 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 211 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 212 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 213 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 215 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 221 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 225 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 232 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 233 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `jira-stage.ts`, `accept-stage-result.ts`, `TicketJob`, `StageResult`, `board-preflight.ts`, `github-delivery.ts`, `index.tsx`, `resume-arrivals.ts`, `wiki-observation.ts`, `run-retrospective.ts`, `it-request.ts`, `OfficeSnapshot`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `sanitize`, `.activeClaims`, `metadata-recheck-cards.ts`, `assignment-poll.ts`, `handsOff`, `retire-backlogged.ts`, `display-check.ts`, `MapView.tsx`, `source-review-evidence.ts`, `judge-resumes.ts`, `.save`, `observed.ts`, `trial-pr-edit.ts`, `OfficeProject`, `activeEffectId`, `review-dependencies.ts`, `conversations/conversations.ts`, `agents.ts`, `jira-azure/workflow.ts`, `route-activation.ts`, `retrospective-subject.ts`, `digest`, `link-draft-issue.ts`, `index.ts`, `brain/brain-maintenance.ts`, `write-boundary.ts`, `retirement-hold.ts`, `deploy.ts`, `observe-github-merges.ts`, `cms-handoff/capture.ts`, `stopped-record.ts`, `pilot-delivery.ts`, `blocker-followups.ts`, `ref_node_crypto`, `metadata-context.ts`, `admit-improvement.ts`, `scheduled-captures.ts`, `tracking-issue.ts`, `prompts/conversations.ts`, `HistoryRefusal`, `it-specialist.ts`, `transition-readback.ts`, `pr-observation-graphql.ts`, `owner-merged-stopped.ts`, `github.ts`, `marker-correction.ts`, `source-review-evidence.ts`, `incidents/routes.ts`, `expired-refusal.ts`, `investigations/ledger.ts`, `checkedProjectKey`, `weekly-rollup.ts`, `goal-reviews.ts`, `pre-tool-vendor-readback.ts`, `source-review-boundary.ts`, `shared.ts`, `jiraBinding`, `run.ts`, `promotion-pr.ts`, `worker-runtime.ts`, `covered-alert/observe.ts`, `accessibility-sources.ts`, `own-work.ts`, `ticket-evidence.ts`, `delivery-task.ts`, `hours-history.ts`, `outbox.ts`, `supersedingDelivery`, `provider-observation.ts`, `session-bridge.ts`, `controller-runtime.ts`, `cms-handoff/ledger.ts`, `indeterminate`, `admit.ts`, `scheduler.ts`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`, `.getEffect`, `restart-writer.ts`, `original-git.ts`, `proof-comment.ts`, `.emit`, `project-graphql.ts`, `jira-time.ts`, `scoped-reads.ts`, `GitHubDelivery`, `resume-control.ts`, `writer-admission.ts`, `time-scope.ts`, `draft-provenance.ts`, `retired-completion.ts`, `.transaction`, `admit-repair-waits.ts`, `dependencies.ts`, `owned-artifact.ts`, `coordination.ts`, `offices.ts`, `bot-redo/request.ts`, `historical-link-edit.ts`, `accounted-write.ts`, `.read`, `jira-attempts.ts`, `assignment-prompt.ts`, `failed-native-files.ts`, `run-accounting.ts`, `move-aside.ts`, `maintenance/maintenance.ts`, `office-authors.ts`, `retire-bot-closed-pr.ts`, `create-candidate.ts`, `knowledge.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `jira-stage.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05771604938271605 - nodes in this community are weakly interconnected._
- **Why does `RecoveryReadEvidence` connect `RecoveryReadEvidence` to `coordination.ts`, `Store`, `recovery-read-scope.ts`, `github-calls.ts`, `call-scope.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `accept-stage-result.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05218365061590145 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `accept-stage-result.ts`, `proof-comment.ts`, `.emit`, `project-graphql.ts`, `StageResult`, `github-delivery.ts`, `original-git.ts`, `board-preflight.ts`, `resume-arrivals.ts`, `run-retrospective.ts`, `GitHubDelivery`, `OfficeSnapshot`, `index.tsx`, `delivery-retry.ts`, `sanitize`, `writer-admission.ts`, `metadata-recheck-cards.ts`, `assignment-poll.ts`, `.activeClaims`, `handsOff`, `retire-backlogged.ts`, `draft-provenance.ts`, `retired-completion.ts`, `dependencies.ts`, `observed.ts`, `cto-collector.ts`, `activeEffectId`, `coordination.ts`, `bot-redo/request.ts`, `jira-azure/workflow.ts`, `retrospective-subject.ts`, `digest`, `link-draft-issue.ts`, `accounted-write.ts`, `retirement-hold.ts`, `.read`, `observe-github-merges.ts`, `stopped-record.ts`, `pilot-delivery.ts`, `metadata-context.ts`, `QAResultsCard.tsx`, `scheduled-captures.ts`, `call-scope.ts`, `prompts/conversations.ts`, `move-aside.ts`, `it-specialist.ts`, `Store`, `office-authors.ts`, `retire-bot-closed-pr.ts`, `owner-merged-stopped.ts`, `SectionTitle`, `marker-correction.ts`, `create-candidate.ts`, `expired-refusal.ts`, `harness-parked-card.ts`, `plan-competition.ts`, `shared.ts`, `worker-runtime.ts`, `covered-alert/observe.ts`, `delivery-task.ts`, `outbox.ts`, `recovery-read-scope.ts`, `scan.ts`, `scheduler.ts`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`, `.getEffect`, `restart-writer.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.038352652101917635 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.08117283950617284 - nodes in this community are weakly interconnected._