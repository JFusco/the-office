# Graph Report - the-office  (2026-12-26)

## Corpus Check
- 2041 files · ~919,706 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11186 nodes · 52553 edges · 240 communities (231 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1510 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fd7c9d4f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- read-only-stop.ts
- accept-stage-result.ts
- stale-base-update.ts
- Conversation.tsx
- StageResult
- board-preflight.ts
- github-delivery.ts
- index.tsx
- resume-arrivals.ts
- Outbox.tsx
- run-retrospective.ts
- it-request.ts
- OfficeSnapshot
- App.tsx
- delivery-retry.ts
- ticket-stage-runner.ts
- authorization.ts
- currentAssignment
- metadata-recheck-cards.ts
- assignment-poll.ts
- MapView.tsx
- handsOff
- lesson-selection.ts
- incidents/routes.ts
- ref_node_fs
- MapView.tsx
- source-review-evidence.ts
- judge-resumes.ts
- .save
- wiki-observation.ts
- trial-comment.ts
- security.ts
- .getEffect
- deploy-command.ts
- review-dependencies.ts
- track-alerts.ts
- conversations/conversations.ts
- agents.ts
- conversations/conversations.ts
- validate-stage.ts
- canonical
- route-activation.ts
- retrospective-subject.ts
- ref_node_fs
- board-recovery-draft.ts
- api-routes.ts
- GitHubOperations
- identity-runtime.ts
- TicketJob
- deploy.ts
- observe-github-merges.ts
- cms-handoff/capture.ts
- credential-spans.ts
- stopped-record.ts
- rate-limit-samples.ts
- scheduled-captures.ts
- blocker-followups.ts
- offices.ts
- metadata-context.ts
- checkedProjectKey
- scheduled-captures.ts
- incidents.ts
- worker-runtime.ts
- call-scope.ts
- telemetry/subscription/boundary.ts
- constellation-runtime.ts
- HistoryRefusal
- it-specialist.ts
- jiraBinding
- snapshot-stores.ts
- Store
- pr-observation-graphql.ts
- owner-merged-stopped.ts
- officeTime
- shared.ts
- archive-plan.cjs
- marker-correction.ts
- source-review-evidence.ts
- redact-evidence.ts
- run-accounting.ts
- marker-adoption.ts
- stage-result-schema.ts
- investigations/ledger.ts
- RecoveryReadEvidence
- observed.ts
- write-boundary.ts
- goal-reviews.ts
- pre-tool-vendor-readback.ts
- source-review-boundary.ts
- projects.ts
- Role
- TelemetryPanel.tsx
- ref_node_sqlite
- deploy-plan.ts
- run.ts
- features.ts
- promotion-pr.ts
- CommandFailure
- admit.ts
- verify-retirement.ts
- accessibility-sources.ts
- index.ts
- evidence-digest.ts
- draft-provenance.ts
- hours-history.ts
- conversations/outbox.ts
- recovery-read-scope.ts
- work-results.ts
- scan.ts
- source-scan-archive.ts
- credential-spans.ts
- daily-cto.ts
- assignments.ts
- session-bridge.ts
- server/cli.ts
- cms-source-coverage.ts
- indeterminate
- admit.ts
- scheduler.ts
- sign-in-unpark.ts
- readiness/failed-check-diagnosis.ts
- process.ts
- session-context-client.ts
- publish-refresh.cjs
- features.ts
- merge-wiki-sync.cjs
- notifications.ts
- restart-writer.ts
- call-ledger.ts
- original-git.ts
- postProofComment
- tracking-issue.ts
- project-graphql.ts
- telemetry/report.ts
- jira-time.ts
- scoped-reads.ts
- service-health.ts
- readBoundedBytesNoFollowSync
- cost-ledger.ts
- .emit
- session-context-client.ts
- github-calls.ts
- contracts/write-identity.ts
- exercise.cjs
- resume-control.ts
- coordination-pump.ts
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- enrollment-gate.ts
- poll-timings.ts
- time-ledger.ts
- features/workflow.ts
- intent.ts
- Feature
- recorded-gh-command.ts
- request-contract.ts
- goal-reporting.ts
- plans.cjs
- coordination.ts
- reviews.ts
- work.ts
- preferences-store.ts
- Offices
- delivery-authority.ts
- draft-handoff.ts
- CommandRegistry
- session-scope.ts
- common.cjs
- windowFor
- source-review-boundary.ts
- validTicket
- failed-native-archive.ts
- timed-statements.ts
- recovery-read-report.ts
- state-parts.ts
- unit-test-scope.mjs
- admit.ts
- merge-reads.cjs
- workflow-audit/audit.ts
- jira-attempts.ts
- DeploymentFence
- retired-links.cjs
- display-slack.ts
- assignment-prompt.ts
- save-report.ts
- vendor-issue-operator.ts
- checkout-status.ts
- bareSpans
- release-marker-policy.ts
- restoreInPlace
- failed-native-files.ts
- telemetry.ts
- reply.ts
- remove-candidate.ts
- resolve-recipient.ts
- reuse-quality.mjs
- maintenance/maintenance.ts
- action-facts.ts
- record-push.ts
- owned-artifact.ts
- retired-links.cjs
- qa-plan-retry.ts
- useLiveTiming.ts
- create-candidate.ts
- incident-command.ts
- knowledge.ts
- implementation-continuation/candidate.ts
- Execute
- excerpts.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- dependabot-tracker-timeline.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- app-config.ts
- json-layers.ts
- ITDeskBlockers.tsx
- quota-governor.ts
- bare-value.ts
- reuse-quality.mjs
- initiative/candidate.ts
- OfficeConfigView.tsx
- interrupted-work-recovery.ts
- session-snapshot-cleanup.ts
- source-comparison-packet.ts
- scan
- metadata-park-words.ts
- seeded-office-lessons.ts
- delivery-subject.ts
- failed-native-provider.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- JiraWorklogTransport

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
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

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

## Communities (240 total, 9 thin omitted)

### Community 0 - "read-only-stop.ts"
Cohesion: 0.05
Nodes (75): nextAttemptAt(), PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, finishedSubjectResolution(), jiraReadbackPrompt(), jiraReconcilePrompt(), plainResume() (+67 more)

### Community 1 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (86): currentBoundWorker(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+78 more)

### Community 2 - "stale-base-update.ts"
Cohesion: 0.08
Nodes (62): readBoundRecovery(), readBoundResult(), inspect(), assertQuotaEffectsSettled(), inheritedOverrides, inspectionOverrides(), assessDeliveryAuthority(), requireDeliveryAuthority() (+54 more)

### Community 3 - "Conversation.tsx"
Cohesion: 0.09
Nodes (37): ChatMarkdown(), Conversation(), send(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown (+29 more)

### Community 4 - "StageResult"
Cohesion: 0.04
Nodes (146): assertOriginal(), recoverCompletedQuota(), reviewedImplementer(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords (+138 more)

### Community 5 - "board-preflight.ts"
Cohesion: 0.11
Nodes (60): hasOrdinaryLaneWrite(), laneEffectKey(), resolveDeliveryWork(), shown(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, assertBoardAdmissionBinding() (+52 more)

### Community 6 - "github-delivery.ts"
Cohesion: 0.03
Nodes (212): BasePreflightBoardRetry, removeAdoptedClone(), file, run, runs, safeComparison(), sha, time (+204 more)

### Community 7 - "index.tsx"
Cohesion: 0.04
Nodes (104): lessonDecisionState(), OutboxLessonDecision(), authors, FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery() (+96 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.08
Nodes (82): restartStoppedWriters(), unchangedSinceAccepted(), coveredAuthority(), dependencyEligibility(), canonical(), displayBySubject(), assessResumes(), Standing (+74 more)

### Community 9 - "Outbox.tsx"
Cohesion: 0.05
Nodes (61): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+53 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (102): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+94 more)

### Community 11 - "it-request.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 12 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (94): TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction(), savedAction() (+86 more)

### Community 13 - "App.tsx"
Cohesion: 0.05
Nodes (59): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+51 more)

### Community 14 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (80): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+72 more)

### Community 15 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (80): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+72 more)

### Community 16 - "authorization.ts"
Cohesion: 0.11
Nodes (42): employeeTargetChanged, proposalDigest(), readEmployeeTarget(), gitRead(), verifiedReferences(), acceptTurn(), Answer, assessor() (+34 more)

### Community 17 - "currentAssignment"
Cohesion: 0.06
Nodes (58): namedRepairIds(), deliveryNextStage(), guard(), casePacket(), originalCase(), refusal, assessment, caseAssessment (+50 more)

### Community 18 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (71): AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+63 more)

### Community 19 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (54): requeueSpentPreflight(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), openDependabotPulls() (+46 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.06
Nodes (61): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge() (+53 more)

### Community 21 - "handsOff"
Cohesion: 0.07
Nodes (88): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+80 more)

### Community 22 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (62): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+54 more)

### Community 23 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (127): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), displayDescendant(), inHistoryOf() (+119 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (57): record(), INVENTORY_FILE, writeDurableIfAbsent(), recoveryFile(), restoreInventory(), approvedReview(), approvedTargets(), checked() (+49 more)

### Community 25 - "MapView.tsx"
Cohesion: 0.08
Nodes (29): PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number(), same() (+21 more)

### Community 26 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (46): original(), baseline, BaselineClaim, checkSourceComparison(), IssueEvidence, readBinding(), scannerIssueEvidence(), SourceIssue (+38 more)

### Community 27 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (65): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered (+57 more)

### Community 28 - ".save"
Cohesion: 0.07
Nodes (73): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), resolveBlockedTransition() (+65 more)

### Community 29 - "wiki-observation.ts"
Cohesion: 0.07
Nodes (50): DeclaredReviewInput, writerHandoffSchema, recordAcceptedKnowledge(), recordCitations(), sameSubject(), acceptedCheckpointResult(), knowledgeCitation(), lessonCitation() (+42 more)

### Community 30 - "trial-comment.ts"
Cohesion: 0.11
Nodes (41): ProofComment, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitBound() (+33 more)

### Community 31 - "security.ts"
Cohesion: 0.04
Nodes (75): ResumeProject, az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), checkMail() (+67 more)

### Community 32 - ".getEffect"
Cohesion: 0.08
Nodes (63): setCardStatus(), CommentIntent, activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard(), settleNotLanded() (+55 more)

### Community 33 - "deploy-command.ts"
Cohesion: 0.08
Nodes (57): pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), DeployCommandOptions, report() (+49 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (65): assessmentSubject(), privateInventory(), backupDependencies(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+57 more)

### Community 35 - "track-alerts.ts"
Cohesion: 0.09
Nodes (33): AlertContext, observeCoveredAlert(), fixedPrewriter(), Attempt, beginAlertScan(), History, observations, Phase (+25 more)

### Community 36 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (35): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+27 more)

### Community 37 - "agents.ts"
Cohesion: 0.05
Nodes (62): ConversationResultSchema, followupReadOnly(), itChatPrompt(), decisionHistory(), HISTORY_RULE, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE (+54 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (64): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+56 more)

### Community 39 - "validate-stage.ts"
Cohesion: 0.33
Nodes (8): HarnessControl, withHarnessWork(), Check, harnessChecks(), harnessValidate(), harnessValidationEligible(), scriptExit(), recordWorkerFailure()

### Community 40 - "canonical"
Cohesion: 0.11
Nodes (25): readRetainedSource(), matchesScannerObservation(), CaptureRecipient, openSourceCapture(), ArchiveBinding, canonical(), observationMarker(), ScanOrigin (+17 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.08
Nodes (49): ActiveEntry, GitHubAppConfig, RouteEntry, prEditProofRefusal(), appHistory(), bindingMatches(), configuredBinding(), held() (+41 more)

### Community 42 - "retrospective-subject.ts"
Cohesion: 0.06
Nodes (61): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+53 more)

### Community 43 - "ref_node_fs"
Cohesion: 0.03
Nodes (238): Fetch, NpmPublication, statementSchema, observePrerequisites(), closeoutReceipt(), creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit() (+230 more)

### Community 44 - "board-recovery-draft.ts"
Cohesion: 0.24
Nodes (14): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), verifiedSuccessorForCloseout(), runHarnessStage(), harnessStageResult(), receipt() (+6 more)

### Community 45 - "api-routes.ts"
Cohesion: 0.11
Nodes (33): alertScanHealth(), assertQuestionVisibility(), featureRoute(), respond(), implementationContinuationRoute(), goalHistory(), PORT, ROOT (+25 more)

### Community 46 - "GitHubOperations"
Cohesion: 0.42
Nodes (4): GitHubOperations, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 47 - "identity-runtime.ts"
Cohesion: 0.08
Nodes (27): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+19 more)

### Community 48 - "TicketJob"
Cohesion: 0.06
Nodes (57): quotaEffects(), readQuotaEffects(), expiredRefusal(), pendingQuotaWriter(), unreplayableQuotaWriter(), originalBoardWrite(), settleOriginalBoard(), cleanupRetiredCheckouts() (+49 more)

### Community 49 - "deploy.ts"
Cohesion: 0.07
Nodes (63): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+55 more)

### Community 50 - "observe-github-merges.ts"
Cohesion: 0.10
Nodes (26): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+18 more)

### Community 51 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (62): decidedFor(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+54 more)

### Community 54 - "rate-limit-samples.ts"
Cohesion: 0.11
Nodes (18): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, PROMPTS, WriteCredential, credentialOptions(), currentWriteCredential() (+10 more)

### Community 55 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (52): createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+44 more)

### Community 56 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (60): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), vendorReadbackConversationHistory() (+52 more)

### Community 57 - "offices.ts"
Cohesion: 0.11
Nodes (56): commandFeature(), reviewQuestions(), readEvidence(), automaticIntakeWait(), reserveReplacement(), stageBudget(), confirmBrief(), classifyFeatureFailure() (+48 more)

### Community 58 - "metadata-context.ts"
Cohesion: 0.04
Nodes (159): retryRead(), assertParkLocal(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), suggestionReceipt() (+151 more)

### Community 59 - "checkedProjectKey"
Cohesion: 0.06
Nodes (82): writerRefused(), writerSuccessor(), hasSource(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible() (+74 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.07
Nodes (49): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), dueSlackReread(), rereadUncertainSlack() (+41 more)

### Community 61 - "incidents.ts"
Cohesion: 0.08
Nodes (53): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), identity(), reserved (+45 more)

### Community 62 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (42): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), dispatchExposure(), prepareExposure(), CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute() (+34 more)

### Community 63 - "call-scope.ts"
Cohesion: 0.09
Nodes (38): failed(), githubAuthError(), graphqlCounts(), revalidated, slurpedPages(), succeeded(), boundGitHubRunner(), currentGitHubOperation() (+30 more)

### Community 64 - "telemetry/subscription/boundary.ts"
Cohesion: 0.06
Nodes (54): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+46 more)

### Community 65 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (39): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+31 more)

### Community 66 - "HistoryRefusal"
Cohesion: 0.08
Nodes (65): assessOriginal(), privatePath(), assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition() (+57 more)

### Community 67 - "it-specialist.ts"
Cohesion: 0.12
Nodes (26): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait(), informationalRecovery() (+18 more)

### Community 68 - "jiraBinding"
Cohesion: 0.05
Nodes (81): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+73 more)

### Community 69 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 70 - "Store"
Cohesion: 0.04
Nodes (56): ConversationRetry, GitHubFeaturePublisher, JiraFeaturePublisher, Settings, Assessment, BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion() (+48 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (49): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody() (+41 more)

### Community 72 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 73 - "officeTime"
Cohesion: 0.07
Nodes (113): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+105 more)

### Community 74 - "shared.ts"
Cohesion: 0.05
Nodes (54): OwnerStepItem, BACKLOG_PROMOTION, disqualifiedPlacements, initialBacklogStatus(), checkProvenance(), GitHubMonitor, responseBody(), boardStatusIdentity() (+46 more)

### Community 75 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 76 - "marker-correction.ts"
Cohesion: 0.07
Nodes (68): CheckoutMismatch, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+60 more)

### Community 77 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (34): knowledgeActivity(), knowledgeActivityPage(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode, GraphPage (+26 more)

### Community 78 - "redact-evidence.ts"
Cohesion: 0.13
Nodes (18): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+10 more)

### Community 79 - "run-accounting.ts"
Cohesion: 0.08
Nodes (44): BoundedRead, attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexTokens, FIELDS (+36 more)

### Community 80 - "marker-adoption.ts"
Cohesion: 0.14
Nodes (26): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), Execute (+18 more)

### Community 81 - "stage-result-schema.ts"
Cohesion: 0.07
Nodes (41): ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same() (+33 more)

### Community 82 - "investigations/ledger.ts"
Cohesion: 0.12
Nodes (35): acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp() (+27 more)

### Community 84 - "observed.ts"
Cohesion: 0.07
Nodes (70): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+62 more)

### Community 85 - "write-boundary.ts"
Cohesion: 0.08
Nodes (50): bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive, Revision (+42 more)

### Community 86 - "goal-reviews.ts"
Cohesion: 0.11
Nodes (24): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+16 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.08
Nodes (44): file, folder, logs, root, qualify(), historicalApprovals, HistoricalCommandPair, HistoricalParserScope (+36 more)

### Community 88 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 89 - "projects.ts"
Cohesion: 0.04
Nodes (87): project, [projectId, jobId, ...extra], [id, job, ...extra], project, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt() (+79 more)

### Community 90 - "Role"
Cohesion: 0.10
Nodes (42): DeliverySlot, label(), personaContext(), TeamView, Department, DEPARTMENTS, EmployeeId, ManagerId (+34 more)

### Community 91 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 92 - "ref_node_sqlite"
Cohesion: 0.13
Nodes (34): directions, meetingBrief(), changeTeam(), id, patch, revision, text, contradictedAssignments() (+26 more)

### Community 93 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (45): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+37 more)

### Community 94 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 95 - "features.ts"
Cohesion: 0.28
Nodes (12): FeatureQuestionProjection, OutboxQuestionRound(), send(), nextQuestion(), orderedQuestions(), questionKey(), questionUrl(), QuestionDialogHost() (+4 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.08
Nodes (44): NOT_LANDED_SETTLE_MS, awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure (+36 more)

### Community 97 - "CommandFailure"
Cohesion: 0.08
Nodes (35): LOCAL_BINDINGS, validModelSetting(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, CommandFailure (+27 more)

### Community 98 - "admit.ts"
Cohesion: 0.07
Nodes (47): controller, messages, Decision, ReportHold, challenge(), confirmSettings(), clients, nativeClient() (+39 more)

### Community 99 - "verify-retirement.ts"
Cohesion: 0.28
Nodes (13): matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims(), originalWorkers(), fixedHandoffObservation() (+5 more)

### Community 100 - "accessibility-sources.ts"
Cohesion: 0.12
Nodes (34): defaultPickupStatus(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), closingPull(), Finding, findingFields (+26 more)

### Community 101 - "index.ts"
Cohesion: 0.07
Nodes (25): close(), config, itSpecialist, loadedRevision, offices, releaseLock, server, serviceHealth (+17 more)

### Community 102 - "evidence-digest.ts"
Cohesion: 0.44
Nodes (7): ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), RequirementPostimage

### Community 103 - "draft-provenance.ts"
Cohesion: 0.06
Nodes (46): cleanupDeliveryScratch(), scratchInstructions(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+38 more)

### Community 104 - "hours-history.ts"
Cohesion: 0.17
Nodes (20): Finding, spentHours(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers() (+12 more)

### Community 105 - "conversations/outbox.ts"
Cohesion: 0.05
Nodes (66): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction() (+58 more)

### Community 106 - "recovery-read-scope.ts"
Cohesion: 0.19
Nodes (25): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), gitHubSourcePinned(), RecoveryReadPurpose, beginRecoveryReadList() (+17 more)

### Community 107 - "work-results.ts"
Cohesion: 0.08
Nodes (40): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+32 more)

### Community 108 - "scan.ts"
Cohesion: 0.15
Nodes (30): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, interval() (+22 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 110 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 111 - "daily-cto.ts"
Cohesion: 0.11
Nodes (18): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest() (+10 more)

### Community 112 - "assignments.ts"
Cohesion: 0.13
Nodes (17): assignmentKnowledge(), LessonSelection, AssignmentLookups, assignmentLookups, Binding, lookupInstructions(), clip(), MISSED_QUERY_LIMIT (+9 more)

### Community 113 - "session-bridge.ts"
Cohesion: 0.11
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 115 - "cms-source-coverage.ts"
Cohesion: 0.13
Nodes (20): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+12 more)

### Community 116 - "indeterminate"
Cohesion: 0.11
Nodes (31): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+23 more)

### Community 117 - "admit.ts"
Cohesion: 0.18
Nodes (25): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+17 more)

### Community 118 - "scheduler.ts"
Cohesion: 0.15
Nodes (15): PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+7 more)

### Community 119 - "sign-in-unpark.ts"
Cohesion: 0.10
Nodes (33): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), hasPendingDelivery() (+25 more)

### Community 120 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (35): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+27 more)

### Community 121 - "process.ts"
Cohesion: 0.11
Nodes (29): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), inactivityWatch(), At, Errno, errno(), GroupInventory (+21 more)

### Community 122 - "session-context-client.ts"
Cohesion: 0.09
Nodes (25): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, InventoryScan, LiveSession (+17 more)

### Community 123 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 124 - "features.ts"
Cohesion: 0.10
Nodes (24): featureItemComplete(), reconcileFeatureCompletion(), FeaturePlanningConfig, normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff (+16 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 126 - "notifications.ts"
Cohesion: 0.07
Nodes (38): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+30 more)

### Community 127 - "restart-writer.ts"
Cohesion: 0.11
Nodes (35): outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), requireEmptyWriter() (+27 more)

### Community 128 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 129 - "original-git.ts"
Cohesion: 0.16
Nodes (29): Classification, fetchMissingTips(), MarkerObservation, Git, hasCommit(), isSha(), Options, originalGit() (+21 more)

### Community 130 - "postProofComment"
Cohesion: 0.53
Nodes (9): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId(), readProofComment() (+1 more)

### Community 131 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (68): coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue() (+60 more)

### Community 132 - "project-graphql.ts"
Cohesion: 0.05
Nodes (105): basePreflightLane(), resumeBasePreflightBoard(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove() (+97 more)

### Community 133 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 134 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 135 - "scoped-reads.ts"
Cohesion: 0.26
Nodes (9): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+1 more)

### Community 136 - "service-health.ts"
Cohesion: 0.15
Nodes (18): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), ProviderStatusChecks, claudeSignedOut(), claudeStatus() (+10 more)

### Community 137 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (42): auditGhOptions, ghConfigIsCurrent(), supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination() (+34 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 139 - ".emit"
Cohesion: 0.06
Nodes (54): configureChannelNotices(), configureNotices(), retryRecipientLookup(), reconcileConversation(), recoverCTOInput(), admitPublisherRecovery(), queueAttestedMetadataReview(), requeueWaitedImplement() (+46 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 141 - "github-calls.ts"
Cohesion: 0.25
Nodes (6): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, QuotaGovernor, Resource

### Community 142 - "contracts/write-identity.ts"
Cohesion: 0.21
Nodes (17): CommentReceipt, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), botEditor(), comparePatchHistory(), editQualification() (+9 more)

### Community 143 - "exercise.cjs"
Cohesion: 0.07
Nodes (19): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+11 more)

### Community 144 - "resume-control.ts"
Cohesion: 0.24
Nodes (9): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 145 - "coordination-pump.ts"
Cohesion: 0.09
Nodes (52): admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop() (+44 more)

### Community 146 - "routing.cjs"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.15
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 150 - "enrollment-gate.ts"
Cohesion: 0.22
Nodes (20): discoveryPrompt(), planPrompt(), currentApproval(), featureGate(), predecessorComplete(), planningContext(), recoveryHeld(), DeliveryPreflight (+12 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 152 - "time-ledger.ts"
Cohesion: 0.19
Nodes (18): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), timeLedger(), syncing, TimeLedger, dueReadback() (+10 more)

### Community 153 - "features/workflow.ts"
Cohesion: 0.06
Nodes (58): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+50 more)

### Community 154 - "intent.ts"
Cohesion: 0.14
Nodes (15): savedImplementation(), ContinuationIO, nativeIO, absent(), candidateParent(), copySavedImplementation(), copyIdentity(), Saved (+7 more)

### Community 155 - "Feature"
Cohesion: 0.19
Nodes (14): helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, helperInstallation(), observeHelperGroups(), stopHelperGroups(), FeatureReviewRunner (+6 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 157 - "request-contract.ts"
Cohesion: 0.24
Nodes (11): contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats(), assertStrictOutputSchema() (+3 more)

### Community 158 - "goal-reporting.ts"
Cohesion: 0.13
Nodes (28): leadershipContext(), knowledgeEntries(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+20 more)

### Community 159 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 160 - "coordination.ts"
Cohesion: 0.05
Nodes (27): savePickup(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+19 more)

### Community 161 - "reviews.ts"
Cohesion: 0.13
Nodes (12): feed, gate, importer, invoice, outbox, panel, quiet, rebalance (+4 more)

### Community 162 - "work.ts"
Cohesion: 0.11
Nodes (23): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+15 more)

### Community 163 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 164 - "Offices"
Cohesion: 0.12
Nodes (6): connectInitiative(), hasUnsavedOfficeMirror(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 165 - "delivery-authority.ts"
Cohesion: 0.06
Nodes (85): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), deliveryAdmission(), assessDeliveryEligibility(), DeliveryAuthorityInput (+77 more)

### Community 166 - "draft-handoff.ts"
Cohesion: 0.15
Nodes (19): pendingQuotaBaseRecovery(), DRAFT_COMMENT_REFUSAL, omissionBinding(), omissionId(), protectedOriginalClaim(), recordDraftCommentOmission(), accountRead(), publicationReadArgs() (+11 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 169 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 170 - "windowFor"
Cohesion: 0.43
Nodes (7): carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 171 - "source-review-boundary.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 172 - "validTicket"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 173 - "failed-native-archive.ts"
Cohesion: 0.18
Nodes (19): checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold, inventory(), priorCase(), requireArchive() (+11 more)

### Community 174 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 175 - "recovery-read-report.ts"
Cohesion: 0.16
Nodes (19): CallCounts, PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal, RecoveryReadVisit (+11 more)

### Community 176 - "state-parts.ts"
Cohesion: 0.19
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 177 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 178 - "admit.ts"
Cohesion: 0.08
Nodes (45): ROLLOUT_MAX_BYTES, CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, exitFailure(), MONTHS, providerLimit(), account(), codexRevision() (+37 more)

### Community 179 - "merge-reads.cjs"
Cohesion: 0.50
Nodes (3): { execFileSync }, mergeGh(), repositoryRead()

### Community 180 - "workflow-audit/audit.ts"
Cohesion: 0.06
Nodes (59): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+51 more)

### Community 181 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (27): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+19 more)

### Community 182 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 183 - "retired-links.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 184 - "display-slack.ts"
Cohesion: 0.19
Nodes (12): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+4 more)

### Community 185 - "assignment-prompt.ts"
Cohesion: 0.12
Nodes (21): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+13 more)

### Community 186 - "save-report.ts"
Cohesion: 0.33
Nodes (7): packedConsumerPnpmRepair(), sha256(), contained(), officeReport(), parsed(), saveQAReport(), settled()

### Community 187 - "vendor-issue-operator.ts"
Cohesion: 0.19
Nodes (17): hasMarker(), invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object(), ReadMode (+9 more)

### Community 188 - "checkout-status.ts"
Cohesion: 0.14
Nodes (14): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+6 more)

### Community 189 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 192 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (20): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+12 more)

### Community 193 - "telemetry.ts"
Cohesion: 0.09
Nodes (29): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+21 more)

### Community 194 - "reply.ts"
Cohesion: 0.23
Nodes (15): Provider, Rejection, boundFormatFailure(), Choice, choice(), choiceWord, explanation, format (+7 more)

### Community 195 - "remove-candidate.ts"
Cohesion: 0.10
Nodes (41): hasLaneEffect(), readBackLegacyLane(), Route, recordCandidateCleanup(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), maintenanceCandidate() (+33 more)

### Community 196 - "resolve-recipient.ts"
Cohesion: 0.17
Nodes (14): DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search, searchIds() (+6 more)

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 198 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (36): maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, BrainMaintenance, CmsFollowUpContext, cmsFollowUpInstructions(), easternDate(), GitHubMaintenance (+28 more)

### Community 199 - "action-facts.ts"
Cohesion: 0.20
Nodes (13): ActionFact, ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+5 more)

### Community 200 - "record-push.ts"
Cohesion: 0.12
Nodes (24): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+16 more)

### Community 201 - "owned-artifact.ts"
Cohesion: 0.21
Nodes (14): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), payload, readPrivateKey(), recipientFingerprint(), sealed (+6 more)

### Community 202 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 204 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 205 - "create-candidate.ts"
Cohesion: 0.27
Nodes (10): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies() (+2 more)

### Community 206 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 207 - "knowledge.ts"
Cohesion: 0.07
Nodes (41): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), learningSignals(), Input, BRAIN_SCOPE (+33 more)

### Community 208 - "implementation-continuation/candidate.ts"
Cohesion: 0.21
Nodes (12): GitRead, nativeGitRead(), patchArgs, sha(), sourceCopyMatches(), sourceFiles(), interruptedImplementation(), verifyContinuationPreservation() (+4 more)

### Community 209 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 210 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 211 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 212 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 213 - "dependabot-tracker-timeline.ts"
Cohesion: 0.24
Nodes (11): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+3 more)

### Community 214 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 215 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 216 - "app-config.ts"
Cohesion: 0.34
Nodes (13): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+5 more)

### Community 217 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 218 - "ITDeskBlockers.tsx"
Cohesion: 0.35
Nodes (9): deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics(), ITDeskBlockers(), followUpStatus(), needsFollowUpOwner() (+1 more)

### Community 219 - "quota-governor.ts"
Cohesion: 0.23
Nodes (10): boardReadFailure(), refusedByRateLimit(), CORE_RESERVE, noQuotaHold, PROBE_INTERVAL_MS, QuotaRefusal, RefusalDeadline, quotaRefusal() (+2 more)

### Community 220 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 221 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 222 - "initiative/candidate.ts"
Cohesion: 0.47
Nodes (9): checkEmployeeTarget(), permitted(), assertCandidateScope(), checkEmployeeDraft(), deliveryBlock(), mergedCloseout(), teamFor(), improvementIntakeGate() (+1 more)

### Community 223 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 224 - "interrupted-work-recovery.ts"
Cohesion: 0.36
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 225 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 226 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 227 - "scan"
Cohesion: 0.33
Nodes (10): alternatingIndex(), cursor(), walk(), delivery(), isRow(), maintenance(), prInventory(), recent() (+2 more)

### Community 228 - "metadata-park-words.ts"
Cohesion: 0.44
Nodes (8): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence()

### Community 229 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 230 - "delivery-subject.ts"
Cohesion: 0.33
Nodes (5): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation()

### Community 231 - "failed-native-provider.ts"
Cohesion: 0.48
Nodes (6): checkout(), FailedCatalog, page(), positive(), sha(), verifyFailedCatalog()

### Community 232 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 233 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `read-only-stop.ts`, `accept-stage-result.ts`, `stale-base-update.ts`, `StageResult`, `board-preflight.ts`, `github-delivery.ts`, `resume-arrivals.ts`, `run-retrospective.ts`, `it-request.ts`, `OfficeSnapshot`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `authorization.ts`, `currentAssignment`, `metadata-recheck-cards.ts`, `assignment-poll.ts`, `handsOff`, `lesson-selection.ts`, `incidents/routes.ts`, `MapView.tsx`, `source-review-evidence.ts`, `judge-resumes.ts`, `.save`, `wiki-observation.ts`, `trial-comment.ts`, `security.ts`, `.getEffect`, `review-dependencies.ts`, `track-alerts.ts`, `conversations/conversations.ts`, `agents.ts`, `route-activation.ts`, `retrospective-subject.ts`, `ref_node_fs`, `board-recovery-draft.ts`, `api-routes.ts`, `identity-runtime.ts`, `TicketJob`, `deploy.ts`, `observe-github-merges.ts`, `cms-handoff/capture.ts`, `stopped-record.ts`, `scheduled-captures.ts`, `blocker-followups.ts`, `offices.ts`, `metadata-context.ts`, `checkedProjectKey`, `scheduled-captures.ts`, `worker-runtime.ts`, `HistoryRefusal`, `it-specialist.ts`, `jiraBinding`, `pr-observation-graphql.ts`, `owner-merged-stopped.ts`, `shared.ts`, `marker-correction.ts`, `source-review-evidence.ts`, `run-accounting.ts`, `marker-adoption.ts`, `investigations/ledger.ts`, `observed.ts`, `write-boundary.ts`, `goal-reviews.ts`, `pre-tool-vendor-readback.ts`, `source-review-boundary.ts`, `projects.ts`, `ref_node_sqlite`, `run.ts`, `promotion-pr.ts`, `CommandFailure`, `verify-retirement.ts`, `accessibility-sources.ts`, `draft-provenance.ts`, `hours-history.ts`, `conversations/outbox.ts`, `daily-cto.ts`, `assignments.ts`, `session-bridge.ts`, `indeterminate`, `admit.ts`, `scheduler.ts`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`, `features.ts`, `notifications.ts`, `restart-writer.ts`, `original-git.ts`, `tracking-issue.ts`, `project-graphql.ts`, `jira-time.ts`, `scoped-reads.ts`, `readBoundedBytesNoFollowSync`, `.emit`, `contracts/write-identity.ts`, `resume-control.ts`, `coordination-pump.ts`, `time-scope.ts`, `enrollment-gate.ts`, `time-ledger.ts`, `features/workflow.ts`, `intent.ts`, `Feature`, `request-contract.ts`, `goal-reporting.ts`, `coordination.ts`, `Offices`, `delivery-authority.ts`, `draft-handoff.ts`, `failed-native-archive.ts`, `state-parts.ts`, `workflow-audit/audit.ts`, `jira-attempts.ts`, `display-slack.ts`, `assignment-prompt.ts`, `remove-candidate.ts`, `maintenance/maintenance.ts`, `action-facts.ts`, `record-push.ts`, `create-candidate.ts`, `knowledge.ts`, `implementation-continuation/candidate.ts`, `Execute`, `dependabot-tracker-timeline.ts`, `initiative/candidate.ts`, `interrupted-work-recovery.ts`, `source-comparison-packet.ts`, `delivery-subject.ts`, `failed-native-provider.ts`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `read-only-stop.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.046153846153846156 - nodes in this community are weakly interconnected._
- **Why does `RecoveryReadEvidence` connect `RecoveryReadEvidence` to `coordination.ts`, `Store`, `recovery-read-scope.ts`, `github-calls.ts`, `recovery-read-report.ts`, `call-scope.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `accept-stage-result.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04434250764525994 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `accept-stage-result.ts`, `stale-base-update.ts`, `tracking-issue.ts`, `project-graphql.ts`, `StageResult`, `github-delivery.ts`, `original-git.ts`, `resume-arrivals.ts`, `board-preflight.ts`, `run-retrospective.ts`, `readBoundedBytesNoFollowSync`, `OfficeSnapshot`, `index.tsx`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `authorization.ts`, `coordination-pump.ts`, `metadata-recheck-cards.ts`, `assignment-poll.ts`, `currentAssignment`, `handsOff`, `enrollment-gate.ts`, `wiki-observation.ts`, `goal-reporting.ts`, `.getEffect`, `track-alerts.ts`, `delivery-authority.ts`, `agents.ts`, `validate-stage.ts`, `draft-handoff.ts`, `retrospective-subject.ts`, `ref_node_fs`, `board-recovery-draft.ts`, `observe-github-merges.ts`, `workflow-audit/audit.ts`, `stopped-record.ts`, `metadata-context.ts`, `scheduled-captures.ts`, `worker-runtime.ts`, `call-scope.ts`, `HistoryRefusal`, `remove-candidate.ts`, `it-specialist.ts`, `App.tsx`, `Store`, `owner-merged-stopped.ts`, `record-push.ts`, `shared.ts`, `officeTime`, `marker-correction.ts`, `create-candidate.ts`, `marker-adoption.ts`, `initiative/candidate.ts`, `interrupted-work-recovery.ts`, `CommandFailure`, `verify-retirement.ts`, `delivery-subject.ts`, `draft-provenance.ts`, `conversations/outbox.ts`, `recovery-read-scope.ts`, `scan.ts`, `scheduler.ts`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`, `restart-writer.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `stale-base-update.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07789678675754626 - nodes in this community are weakly interconnected._
- **Should `Conversation.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09288824383164006 - nodes in this community are weakly interconnected._