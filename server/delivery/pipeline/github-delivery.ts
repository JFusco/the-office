import { AttestedCloseoutWait } from '../closeout/attested-closeout-cards';
import { publishedWriterInvocation, captureFailedCandidate } from '../recovery/published-target/capture-failed-candidate';
import { PublishedTargetMoved } from '../recovery/published-target/refs';
import { ReleaseMarkerRefusal } from '../publication/release-marker-stop';
import { runFreshTargetStage } from '../recovery/fresh-target/run';
import { WikiInventoryClaimDisplaced } from '../closeout/wiki-inventory-claim';
import { completedBoardContinuation } from '../recovery/board-block-history';
import { restoreBlockedDecision } from '../recovery/board-block-disposition';
import { writerAdmission } from '../intake/dependabot/writer-admission';
import { captureWriterBinding } from '../intake/dependabot/writer-observation';
import { implementationLane } from '../intake/automatic-lane';
import { resumedBoardPreflight } from '../recovery/board-preflight-resume';
import { assertTechnicalReviewRecheckSafe } from './technical-review/recheck-safety';
import { currentAssignment as currentReviewAssignment } from '../../workers/assignment-context';
import { publishTechnicalReviewPark } from '../parking/technical-review-park';
import { runTechnicalReview } from './technical-review/run-review';
import { claimOwnsReview, ordinaryWriter, WriterHandoffDisplaced } from './technical-review/writer-handoff';
import { creditedTechnicalReview } from './technical-review/review-credit';
import { accountQuotaWait } from './account-quota-wait';
import { QuotaWait } from '../../workers/quota/routing';
import { readFinishedWorker } from '../recovery/published-target/read-worker';
import { matchingOwner } from '../intake/admitted-assignees';
import { refreshStage } from '../recovery/stale-draft/stage';
import { bindRefreshClaim, stopRefresh, verifyRefreshStage } from '../recovery/stale-draft/claim';
import { acceptRefreshStage, refreshInstructions } from '../recovery/stale-draft/accept';
import { inspectResumingDraft, bindDraftClaim, retainDraftFailure } from '../recovery/unsent-draft/publication';
import { scheduleStoppedCards, waitingForCard } from '../stopped-card/schedule';
import { hasUncertainEffects } from './uncertain-effects';
import { stoppedBasePackageInstruction } from '../recovery/stopped-base-package';
import { runStoppedBaseReview } from '../recovery/stopped-base-review';
import { stoppedBaseNextStage } from '../recovery/stopped-base-gates';
import { saveQAReport } from '../../qa/save-report';
import { officeQADirectory } from '../../qa/assignment';
import { qaTimeLimit } from '../../qa/time-limit';
import { STAGE_STALL_LIMIT_MS } from '../../workers/stall-limit';
import { routeAutomationMerge } from '../readiness/automation-merge';
import { withRecoveryReader } from '../repairs/bot-redo/recovery-reader';
import { continueSupersededWikiPR } from '../closeout/superseded-wiki-pr';
import { FreshMergeReview } from '../readiness/refresh-merge-review';
import { assertFeatureGate } from '../../features/enrollment-gate';
import { bindDelivery } from '../../features/delivery-binding';
import { scopeRepairResumeInstruction, scopeRepairResumeNextStage } from '../recovery/scope-repair/scope-repair-resume';
import { retireUnstartedDelivery } from '../recovery/retire-unstarted-delivery';
import { requireSavedPrerequisites } from '../recovery/implementation/saved-prerequisite-handoff';
import { CurrentChecksFailed, selectedFailureSummary } from '../readiness/current-checks-failed';
import { CheckStillFinishing, checksReadAgain, CurrentChecksWait } from '../readiness/github-check-selection';
import { SourceClosed } from './source-closed';
import { writerRestartInstruction } from '../attempts/restart-instruction';
import { applyReviewWait, readReviewWait } from '../readiness/review-wait';
import { maintenanceVerifiedDraft, returnDraftToPromotion } from '../publication/maintenance-verified-draft';
import { stopReason } from './stop-reason';
import { persistMarkerStop } from '../publication/marker-interruption';
import { assertCorrectionCheckout, runMarkerCorrection, startWorking } from '../publication/marker-correction-task';
import { checkoutIdentity } from './technical-review/checkout';
import { observeWriterCheckout } from '../publication/return-marked-candidate';
import { endDeliveryQuota, noteDeliveryStop } from '../attempts/stop-evidence';
import { prepareRefusalPickup } from '../parking/refusal-pickup';
import { RefusalPickupParkFailure } from '../parking/park';
import { ConflictingRefusal, repeatRefusal, refusalOrigin } from './blocked-implement-refusal';
import { assertNoModelFallback } from '../attempts/retry-entry';
import { redispatchSavedAssessment } from '../recovery/redispatch-assessment';
import { finishMetadataPark } from '../parking/finish-metadata-park';
import { inspectMetadataPark, recordMetadataParkIssueStop } from '../parking/inspect-metadata-park';
import { retireRefusedQA, savedQAResult } from '../recovery/reaccept-qa-result';
import { verifyInitialDraftConflictPreparation } from '../recovery/preparation/post-conflict-preparation';
import { runSourceConfiguration } from '../recovery/implementation/activation-recovery';
import { holdReason } from '../../office/project-holds';
import { handsOff, harnessDelivers } from '../harness/scope';
import { findingsBlock } from '../findings/advisory';
import { runHarnessStage } from '../harness/run-harness-stage';
import { dependabotReviewGuidance } from '../intake/dependabot/review-guidance';
import { createCandidate } from '../candidate/create-candidate';
import { moveLane } from '../board/move-lane';
import { assertDeliveryMayMutate } from '../harness/guards';
import { BOARD_RULE, DECISION_RULE, conflictRefreshInstruction, implementInstruction } from '../harness/stage-instructions';
import { REPAIR_DIAGNOSIS, verifyRepairCandidate } from '../repairs/delivery-repairs';
import { reconcileNativeDelivery } from '../../maintenance/brain/brain-delivery-readback';
import * as readiness from '../readiness/github-readiness';
import * as closeout from '../recovery/closeout/github-closeout';
import { deliveryHumanInputs, deliveryInputSha256 } from '../../github/github-context';
import { ProjectProgress } from '../board/project-progress';
import { shortSummary } from '../../../src/work/work-summary';
import type { AssignedIssue } from '../../../src/shared';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Store } from '../../store/store';
import type { Engine } from '../../scheduling/engine';
import type { DependencyStores } from './dependencies';
import { stageRole } from './stage-roles';
import type { TicketJob, StageResult, Role } from '../../../src/shared';
import { nextJobStage } from './approach';
import { ResultSchema } from '../../workers/agents';
import { command } from '../../workers/process';
import { implementationContinuationInstruction } from '../recovery/implementation/prompts/implementation-continuation';
import { discover, refreshDependencies, routeExisting } from '../intake/pr-discovery';
import { reconcileWrongLink, reconcilePreparation, reconcileReview, reconcileBaseUpdate } from '../recovery/stage-reconciliation';
import { approveMerge } from '../readiness/approve-merge';
import { observe } from './observe-prs';
import { jobMayRun, runtimeOnly } from '../../triage/work-authority';
import { queueConflictRepair, queueCIRepair, recoverMergeCI, queueSourceRepair } from '../repairs/queue-repairs';
import { trackAdoptedReview } from '../readiness/track-adopted-review';
import { continuationGuard } from '../recovery/implementation/continuation-guard';
import { preparationChecksPending } from '../readiness/preparation-checks';
import type { BasePreflightBoardRetry } from '../attempts/base-preflight-board';
import { basePreflightReads, exhaustBasePreflight } from '../attempts/base-preflight-read';
import { stagePrompt } from './stage-prompts';
import { deliveryTask } from './delivery-task';
import { acceptStageResult } from './accept-stage-result';
import { runCIRepair } from '../repairs/run-ci-repair';
import { assertMetadataBinding, metadataAppliesToHead } from '../publication/metadata-context';
import { assertAttestedSelection, currentAttestedRecheck } from '../publication/attested-metadata-state';
import { verifyAttestedReviewCard } from '../stopped-card/attested-card-readback';
export { hasUncertainEffects };
export function pendingPreparationCheck(f: StageResult['findings'][number], checksPending = false) {
    if (['source-acceptance', 'review', 'supporting-references'].includes(f.id))
        return true; // Content and review gates carry into Lead review; metadata preparation never approves them.
    if (f.id === 'checks')
        return checksPending; // Only complete current-head provider observations may defer checks.
    return false; // Unknown findings block this stage, regardless of narrative wording.
}
export function deliveryNextStage(job: TicketJob): TicketJob['stage'] {
    const stopped = stoppedBaseNextStage(job); if (stopped) return stopped;
    const resumed = scopeRepairResumeNextStage(job); if (resumed) return resumed;
    if (job.implementationContinuation?.phase === 'acceptance' && ['review', 'validate'].includes(job.stage)) return job.stage === 'review' ? 'validate' : 'draft';
    return nextJobStage(job);
}
// Durable stages share the same Office lane as intake and maintenance. An
// interrupted writer is never implicitly retried by an observation or restart.
// Legacy workers used descriptive labels. Accept only the known meanings and
// canonical targets; live issue, board, comment and Actions checks still gate reconciliation.
export function closeoutReceipt(result: StageResult, action: string, issueUrl: string, boardUrl: string) {
    const aliases: Record<string, string> = { 'issue-close': 'Verify issue closure', 'issue-comment': 'Create focused issue closeout comment', 'board-status': 'Verify existing board card status' };
    return result.receipts.find(r => r.verified && !r.uncertain && (r.id === action || r.action === action || r.action === aliases[action] && (action === 'issue-comment' ? new RegExp(`^${issueUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}#issuecomment-\\d+$`).test(r.target) : r.target === (action === 'board-status' ? boardUrl : issueUrl))));
}
export class GitHubDelivery {
    constructor(public store: Store, public engine: Engine, public execute: typeof command = command,
        public sessionBridge?: Pick<import('../../workers/session-bridge').SessionBridge, 'refresh' | 'forProject'>) { }
    get jobs() { return this.store.state.coordination!.jobs ??= []; }
    observableJobs() {
        const state = this.store.state.coordination!;
        return runtimeOnly(state) ? this.jobs.filter(job => jobMayRun(state, job)) : this.jobs;
    }
    enqueue(key: string, pr = 0, automaticStatus?: string, admission?: { kind: import('../../../src/contracts/work').DeliveryAdmission['kind']; reference: string }, assignees?: string[]) {
        assertFeatureGate(this.store, key);
        if (this.jobs.some(j => j.key === key && j.status !== 'cancelled'))
            return;
        const job: TicketJob = { id: crypto.randomUUID(), key, requestedAt: new Date().toISOString(), status: 'queued', stage: pr ? 'prepare-pr' : 'implement', detail: pr ? 'Existing PR routed to Sam; no duplicate development.' : 'Waiting for the Office team.', head: '', worktree: '', branch: '', pr, automaticStatus, prUrl: pr ? `https://github.com/${this.store.project.repository}/pull/${pr}` : '', existingPR: !!pr, steps: [] };
        const observed = this.store.state.coordination?.listener.assigned.find(issue => issue.key === key);
        const owners = assignees ?? observed?.assignees ?? (observed?.assignee ? [observed.assignee] : undefined);
        if (owners) job.admittedAssignees = [...owners];
        if (admission) job.admission = { ...admission, projectId: this.store.project.id, jobId: job.id, key, at: job.requestedAt };
        job.improvementId = this.store.state.knowledge?.improvements?.find(item => item.providerId === key)?.id;
        this.store.transition('github-delivery-queued', `${key} queued for ${pr ? 'Lead PR review' : 'development'}.`, () => {
            this.jobs.push(job);
            captureWriterBinding(this.store, job);
        }, 'pm', key);
    }
    async reconcileNativeDelivery(key: string) { return reconcileNativeDelivery.call(this, key); }
    async api(path: string) { return JSON.parse(await this.execute('gh', ['api', `repos/${this.store.project.repository}${path ? `/${path}` : ''}`], { cwd: this.store.project.repo, timeout: 60000, readOnly: true })); }
    async readinessPolicy(head: string) { return readiness.readinessPolicy.call(this, head); }
    async verifyPR(job: TicketJob, requireTarget = false, read?: (kind: 'pull-request' | 'issue-links' | 'issue-links-pages') => Promise<any>, observed?: (value: unknown) => void) { return readiness.verifyPR.call(this, job, requireTarget, read, observed); }
    /** True only on positive evidence that the job's PR is already merged; any read failure is not evidence. */
    async mergedOutside(job: TicketJob): Promise<boolean> { try { return !!(await this.verifyPR(job, true)).merged_at; } catch { return false; } }
    async preparationChecksPending(job: TicketJob, result: StageResult): Promise<boolean>  { return preparationChecksPending.call(this, job, result); }
    async discover(assigned: AssignedIssue[], inventory?: import('../intake/shared-pr-inventory').PullInventory, permit?: import('../intake/pr-discovery').LinkedPickup, observedLinks?: ReadonlySet<string>[]) { return discover.call(this, assigned, inventory, permit, observedLinks); }
    async merge(job: TicketJob) { return readiness.merge.call(this, job); }
    async refreshDependencies(inventory?: import('../intake/shared-pr-inventory').PullInventory) { return refreshDependencies.call(this, inventory); }
    async routeExisting(key: string, pr: number, owners?: string[], allow?: () => boolean, reviewId?: string) { return routeExisting.call(this, key, pr, owners, allow, reviewId); }
    async reconcileWrongLink(key: string) { return reconcileWrongLink.call(this, key); }
    async reconcilePreparation(key: string) { return reconcilePreparation.call(this, key); }
    async reconcileReview(key: string,originalWorkId='') { return reconcileReview.call(this, key, originalWorkId); }
    async approveMerge(key: string, head: string) { return approveMerge.call(this, key, head); }
    async reconcileBaseUpdate(key: string) { return reconcileBaseUpdate.call(this, key); }
    async reconcileCloseout(key: string) { return closeout.reconcileCloseout.call(this, key); }
    /** Observation reads a recovering bot PR through a call-local reader (`repairs/bot-redo/recovery-reader.ts`). */
    async observe(dependencyStores?: () => DependencyStores) { return observe.call(withRecoveryReader(this), dependencyStores); }
    async queueConflictRepair(key: string, reason: 'conflicts' | 'ci' = 'conflicts') { return queueConflictRepair.call(this, key, reason); }
    async queueCIRepair(job: TicketJob) { return queueCIRepair.call(this, job); }
    async recoverMergeCI(job: TicketJob) { return recoverMergeCI.call(this, job); }
    async finishLeadReview(job: TicketJob, result: StageResult, current?: any) { return readiness.finishLeadReview.call(this, job, result, current); }
    /** Refresh asynchronous facts, then repeat synchronous grant/claim/evidence fences at persistence. */
    async continuationGuard(job: TicketJob,reconciliation?:import('../../../src/shared').HarnessRequest) { return continuationGuard.call(this, job, reconciliation); }
    async queueSourceRepair(job: TicketJob, result: StageResult, root: string) { return queueSourceRepair.call(this, job, result, root); }
    async step(job: TicketJob, stores?: () => import('./dependencies').DependencyStores, retryBoard?: BasePreflightBoardRetry) {
        if (job.freshTarget && await runFreshTargetStage(this, job)) return;
        if (waitingForCard(job)) { scheduleStoppedCards(this.store); return; }
        const alertDecision = writerAdmission(this, job, stores);
        if (alertDecision && !(await alertDecision)()) return;
        bindDelivery(this.store, job, job.id);
        // The job working, a pending release-marker correction bound to this claim, and the stage event commit together.
        const refreshing = refreshStage(job);
        const unbound = refreshing ? undefined : startWorking(this.store, job, () => { bindDraftClaim(this.store, job); this.store.emit('github-delivery-stage', `${job.key} · ${job.stage}`, 'pm', job.key); });
        const project = this.store.project, root = resolve(this.store.dataRoot, 'ticket-work', job.id);
        mkdirSync(root, { recursive: true });
        let recordWait: ReturnType<typeof accountQuotaWait> | undefined;
        const blockedEpisode = job.stage === 'update-base' && !job.baseBoardPreflight?.acceptedHead && job.baseBoardPreflight?.blockedContinuation;
        const boardAdmission = completedBoardContinuation(this.store, job);
        let preserveDisposition = false;
        let workerDispatched = false;
        let publishedWriter: ReturnType<typeof publishedWriterInvocation>;
        const preflight = basePreflightReads(this.store, job, this.execute, retryBoard);
        const pickup = job.stage === 'implement' ? job.refusalPickup : undefined;
        const pickupClaim = pickup && !pickup.dispatched ? currentReviewAssignment()?.claim : undefined;
        const pickupDisplaced = () => pickupClaim && !claimOwnsReview(this.store, job, pickupClaim, 'implement');
        const writerClaim = job.stage === 'implement' && ordinaryWriter(this.store, job) ? currentReviewAssignment()?.claim : undefined;
        const writerDisplaced = () => writerClaim && (this.jobs.find(current => current.id === job.id) !== job ||
            !this.store.activeClaims().some(claim => claim.id === writerClaim.id));
        try {
            if (unbound) throw unbound;
            const preflightHead = job.head;
            const recoveredBoard = resumedBoardPreflight(this, job, () => assertDeliveryMayMutate(this.store, this.jobs, job, preflightHead));
            assertTechnicalReviewRecheckSafe(this.store, job);
            if (refreshing) {
                if (await readFinishedWorker(this, job)) return;
                bindRefreshClaim(this, job);
                await verifyRefreshStage(this, job);
            }
            if (job.unsentDraftRecovery && !job.unsentDraftRecovery.completedAt)
                await inspectResumingDraft(this.store, job, this.execute);
            assertDeliveryMayMutate(this.store, this.jobs, job, job.head);
            if (job.implementationContinuation && (this.store.state.paused || holdReason(this.store.project, job.key))) throw new Error('Continuation is paused or held');
            if (handsOff(this.store) && holdReason(this.store.project, job.key)) throw new Error(`${job.key} is held: ${holdReason(this.store.project, job.key)}`);
            if(job.savedPrerequisiteHandoff&&!await requireSavedPrerequisites(this,job)){
                job.status='queued';job.detail='Independent review waits for fresh verified prerequisite merge';return;
            }
            if (await continueSupersededWikiPR(this, job, root)) return;
            if (await routeAutomationMerge(this, job)) return;
            if (await runStoppedBaseReview(this, job)) return;
            await inspectMetadataPark(this, job);
            if (recoveredBoard) await recoveredBoard.verify();
            await new ProjectProgress(this.store, this.execute).reconcile(job);
            const issue = await preflight.read('issue', () => this.api(`issues/${Number(job.key.slice(3))}`));
            if (await retireUnstartedDelivery(this, job, issue)) return;
            if (issue.pull_request || !['closeout', 'ci-recovery'].includes(job.stage) && issue.state !== 'open' || (!job.existingPR || !!job.admittedAssignees) && !matchingOwner(job, issue.assignees)) {
                recordMetadataParkIssueStop(this, job, issue);
                throw new SourceClosed('Issue is closed or no longer assigned to its admitted owners; delivery stopped');
            }
            if (await publishTechnicalReviewPark(this, job)) return;
            const pickupWriter = await prepareRefusalPickup(this, job, stores);
            if (job.stage === 'implement' && job.automaticStatus && !pickupWriter) {
                const board = await this.engine.github.board();
                if (!board || board.error)
                    throw new Error(board?.error || 'Board unavailable');
                const status = board.items.find(i => i.repository === project.repository && i.number === issue.number)?.status;
                if (!implementationLane(this.store, job, status))
                    throw new Error('Automatic pickup rule or live board lane changed before implementation');
            }
            if (harnessDelivers(this.store, job) && job.stage === 'implement' && !pickupWriter) {
                const expectedHead = job.head;
                const assertCurrent = () => assertDeliveryMayMutate(this.store, this.jobs, job, expectedHead);
                assertCurrent();
                await assertCorrectionCheckout(this, job);
                await createCandidate(this.store, this.execute, job, issue, assertCurrent);
                await moveLane(this.store, this.execute, job, 'In progress', assertCurrent);
            }
            if (!refreshing && job.stage === 'update-base' && job.pr) {
                const current = await preflight.read('pr', () => this.verifyPR(job, true));
                const expectedRemote = job.repairCycle?.phase === 'repair' ? job.repairCycle.publishedHead : job.head;
                if (current.state !== 'open' || current.head.sha !== expectedRemote || current.head.ref !== job.branch)
                    throw new Error('Published repair identity or draft state changed; reconcile before source work');
            }
            if (!refreshing && harnessDelivers(this.store, job) && job.stage === 'update-base') {
                const head = job.head;
                const authority = () => assertDeliveryMayMutate(this.store, this.jobs, job, head);
                const guard = () => { preflight.guard(); authority(); };
                const operation = recoveredBoard ? recoveredBoard.operation : preflight.operation;
                await moveLane(this.store, preflight.lane, job, 'In progress', guard, job.pr,
                    recoveredBoard || !operation ? operation : { ...operation, claim: guard, readBackGuard: () => { preflight.guardClaim(); authority(); } });
            }
            if (job.stage === 'draft' && job.approach) {
                const next = nextJobStage({ ...job, stage: 'validate' });
                if (next !== 'draft') {
                    job.stage = next;
                    job.status = 'queued';
                    job.detail = 'The team selected additional current-head checks before draft publication.';
                    return;
                }
            }
            if (job.stage === 'ci-recovery') {
                await this.recoverMergeCI(job);
                return;
            }
            if (job.stage === 'merge') {
                this.store.agent('lead', { activity: 'working', ticket: job.key, task: `${job.key} · Checking and merging PR #${job.pr}` });
                await this.merge(job);
                return;
            }
            if (job.stage === 'lead-pr') {
                if (await finishMetadataPark(this, job)) return;
                if (job.parked?.published) throw new Error('The published park still requires its original decision or an exact metadata recheck');
                const attested = currentAttestedRecheck(job);
                if (attested) {
                    assertAttestedSelection(this.store, job, attested.consumedBy ? job.prMetadataRepair : undefined);
                    await verifyAttestedReviewCard(this, job);
                } else if (await runCIRepair(this, job, issue, root)) return;
                const reviewed = await this.verifyPR(job);
                // A draft a maintenance run already reviewed and verified is marked ready by the harness, not waited on.
                if (!attested && returnDraftToPromotion(this.store, job, reviewed)) {
                    this.store.emit('pr-promotion-queued', `${job.key}: ${job.detail}`, 'pm', job.key);
                    return;
                }
                if (attested && (reviewed.mergeable === false || reviewed.head.sha !== job.head))
                    throw new Error('The exact operator-selected head changed or now conflicts with its target');
                const wait = await readReviewWait(this, job, reviewed);
                if (wait) {
                    endDeliveryQuota(job);
                    applyReviewWait(job, wait, this.store.clock.now());
                    // The observer must queue the review afresh once the PR is reviewable, whatever it last saw.
                    delete job.lastPRFingerprint;
                    this.store.emit('pr-review-waiting', `${job.key}: ${wait.detail}`, 'lead', job.key);
                    return;
                }
                if (!attested && await redispatchSavedAssessment(this, job, root)) return;
                const saved = job.steps.filter(s => s.stage === 'lead-pr').at(-1)?.result;
                if (!attested && (job.reviewInputSha256 === deliveryInputSha256(this.store, job.key) || !job.reviewInputSha256 && !deliveryHumanInputs(this.store, job.key).length) && job.reviewContext?.issueUpdatedAt && job.reviewContext.prUpdatedAt && job.reviewContext.baseSha && job.reviewContext.issueUpdatedAt === issue.updated_at && job.reviewContext.step === job.steps.length - 1 && saved?.outcome === 'passed' && saved.prId === job.pr && !job.steps.some(s => hasUncertainEffects(s.stage, s.result)) && saved.evidence.length && !findingsBlock(this.store, saved.findings, f => f.status === 'open') && !hasUncertainEffects('lead-pr', saved)) {
                    const current = await this.verifyPR(job);
                    if (current.state === 'open' && current.base.ref === project.target && job.reviewContext.target === current.base.ref && job.reviewContext.baseSha === current.base.sha && job.reviewContext.prUpdatedAt === current.updated_at && job.reviewContext.head === current.head.sha && saved.commit === current.head.sha) {
                        await this.finishLeadReview(job, saved, current);
                        this.store.emit('pr-review-reused', `${job.key}: saved independent review reused for the unchanged PR head; current GitHub metadata reverified. No model rerun or external write.`, 'lead', job.key);
                        return;
                    }
                }
            }
            const inputSha256 = deliveryInputSha256(this.store, job.key);
            const discoveryNote = job.discoveryRecovery ? this.store.state.projectNotes.find(note => note.id === job.discoveryRecovery!.noteId && note.ticket === job.key) : undefined;
            if (job.discoveryRecovery && !discoveryNote)
                throw new Error('Revised discovery scope note is missing');
            if(job.implementationContinuation?.sourceConfig&&!job.implementationContinuation.sourceConfig.reviewedSha256&&['repair','technical-review'].includes(job.implementationContinuation.phase)){await runSourceConfiguration(this,job);return;}
            const technicalPhase = !!job.implementationContinuation && job.implementationContinuation.phase !== 'acceptance';
            const recoveredFindingIds = job.savedPrerequisiteHandoff?.findingIds || (job.implementationRecovery?.kind === 'candidate' ? job.candidateRecovery?.findingIds : job.discoveryRecovery?.findingIds);
            if (!refreshing && ['review', 'lead-pr'].includes(job.stage) && !technicalPhase && !(job.stage === 'lead-pr' && currentAttestedRecheck(job)))
                await new ProjectProgress(this.store, this.execute).reviewStarted(job);
            const continuation = job.implementationContinuation && (!job.pr || technicalPhase) && ['review', 'scope-repair', 'validate'].includes(job.stage) ? await this.continuationGuard(job) : undefined;
            const reviewStart = job.stage === 'lead-pr' ? await this.verifyPR(job) : undefined;
            if (reviewStart && currentAttestedRecheck(job) && (reviewStart.mergeable === false || reviewStart.head.sha !== job.head))
                throw new Error('The exact operator-selected head changed or now conflicts with its target');
            if (reviewStart) trackAdoptedReview(this.store, this.jobs, job, reviewStart);
            let policyInstruction = '';
            if (reviewStart) {
                const policy = await this.readinessPolicy(reviewStart.head.sha), path = resolve(root, `github-policy-${crypto.randomUUID()}.json`);
                writeFileSync(path, JSON.stringify(policy, null, 2));
                policyInstruction = `VERIFIED NATIVE GITHUB POLICY: ${JSON.stringify(policy)}. Saved at ${path}. These successful reads use the Office's existing gh authentication and include every repository/inherited ruleset page. When protectionDetailRequired=false, GitHub reports an unprotected target with no rulesets: the administrative /branches/{branch}/protection endpoint is unnecessary and MUST NOT be called. Preserve earlier connector denials as diagnostics for that unused operation; do not repeat the denied call or request broader permissions. This packet resolves only policy discovery, not source acceptance, required checks, review threads, holds or merge readiness. If protectionDetailRequired=true, inspect all applicable rules using permitted native reads; missing required policy evidence remains blocking. Prefer the configured native gh reader for GitHub readiness rather than mixing connector credentials. Reuse the saved source review and checks for the unchanged head; reassess only the remaining live readiness gates.`;
            }
            const role: Role = stageRole(job.stage);
            if (job.stage === 'prepare-pr') {
                if (metadataAppliesToHead(this.store, job)) assertMetadataBinding(this, job);
                const current = await this.verifyPR(job);
                if (metadataAppliesToHead(this.store, job) && (current.head.sha !== job.head || current.head.ref !== job.branch))
                    throw new Error('Bound metadata head changed before preparation; no overwrite or worker');
                job.head = current.head.sha;
                job.branch = current.head.ref || job.branch;
                await verifyInitialDraftConflictPreparation(this,job,current.draft===true);
                this.store.save();
            }
            const readyChecks = maintenanceVerifiedDraft(this.store, job) || ['review', 'validate'].every(stage => (stage === 'review' && job.approach?.review === 'none' || stage === 'validate' && job.approach?.validation === 'developer-checks') || (stage === 'review' && job.technicalReviewWriter?.candidate.head === job.head
                ? (() => { const review = creditedTechnicalReview(job); return review?.outcome === 'passed' && !findingsBlock(this.store, review.findings, f => f.status === 'open'); })()
                : job.steps.some(s => s.stage === stage && s.result.outcome === 'passed' && s.result.commit === job.head && !findingsBlock(this.store, s.result.findings, f => f.status === 'open'))));
            let instructions = technicalPhase ? implementationContinuationInstruction(job, continuation!.notes) : stagePrompt({ store: this.store, project, job, root, issue, readyChecks });
            const beforeWorkers = new Set((this.store.state.workLog || []).map(work => work.id));
            this.store.state.lastHandoff = { at: new Date().toISOString(), from: 'pm', to: role, ticket: job.key };
            if (job.stage === 'review' && job.repairCycle?.phase === 'diagnosis') {
                if (job.repairCycle.diagnosisAttempted) throw new Error('The bounded revised-approach assessment was already attempted; retain its result for reconciliation');
                job.repairCycle.diagnosisAttempted = true; this.store.save();
                instructions = REPAIR_DIAGNOSIS;
            }
            if (job.stage === 'update-base' && job.repairCycle?.phase === 'repair') {
                await verifyRepairCandidate(project, job, this.execute);
                instructions = `Repair only the scoped source/check defects on the existing owned candidate ${job.head}, branch ${job.branch}, worktree ${job.worktree}. Findings ${JSON.stringify(job.repairCycle.pendingFindingIds)} from ${job.repairCycle.sourceStage}; inspect the complete retained stage result, diagnostic paths and original receipts below. Verify exact origin, current HEAD, clean worktree, current issue/comments/holds and native ownership before editing. Preserve original commits and IDs. Run missing mandatory repository checks and retain their exact-head receipts as actual work; do not return to read-only review merely to request those receipts again. For a source defect, make a follow-up commit on this SAME branch/worktree. A check-only finding needs truthful passing check evidence and may retain the unchanged head; never manufacture a source edit or commit. No push, PR, source acceptance, issue/board write, reset, duplicate worktree or mutation retry. A genuine permission/service/scope/human hold must remain explicit. Return an actual disposition for every original finding. Independent current-head review and verification follow; do not reduce the approach to escape a failure.`;
            }
            if (harnessDelivers(this.store, job) && job.stage === 'implement' && !technicalPhase)
                instructions = implementInstruction(project, job, issue.number, root);
            if (harnessDelivers(this.store, job) && job.stage === 'update-base' && job.repairReason === 'conflicts' && job.pr && !job.repairCycle?.pendingFindingIds?.length)
                instructions = conflictRefreshInstruction(project, job, root, recoveredBoard?.target);
            if (refreshing) instructions = refreshInstructions(job, root);
            instructions += `\n${scopeRepairResumeInstruction(this.store,job)}`;
            instructions += `\n${writerRestartInstruction(job)}`;
            instructions += `\n${dependabotReviewGuidance(this.store, job)}`;
            instructions += `\n${await stoppedBasePackageInstruction(this, job)}`;
            // The exceptional prepare-pr worker still owns its retarget/promotion steps.
            if (handsOff(this.store))
                instructions += `\n${job.stage === 'prepare-pr' || !harnessDelivers(this.store, job) ? '' : BOARD_RULE}\n${DECISION_RULE}`;
            const candidateAtStart = JSON.stringify({ id: job.id, stage: job.stage, head: job.head, branch: job.branch, worktree: job.worktree });
            const candidateBaseAtStart = job.candidateBase;
            const originClaim = job.stage === 'implement' ? currentReviewAssignment()?.claim.id : undefined;
            const expectedHead = job.head;
            let refusalCheckout: string | undefined;
            if (job.stage === 'implement' && job.worktree) {
                try { refusalCheckout = checkoutIdentity(job.worktree); } catch { /* Missing identity precludes automatic parking. */ }
            }
            const writerCheckout = await observeWriterCheckout(this, job);
            const reacceptedQA = await savedQAResult(this, job);
            const harnessResult = reacceptedQA ?? await runHarnessStage(this, job, root, readyChecks);
            if (!harnessResult) { assertNoModelFallback(job); assertDeliveryMayMutate(this.store, this.jobs, job, expectedHead); }
            const correction = harnessResult ? undefined : await runMarkerCorrection(this, job, { store: this.store, root, inputSha256, beforeWorkers,
                task: text => deliveryTask({ store: this.store, project, job, root, issue, instructions: text, policyInstruction, discoveryNote, technicalPhase, recoveredFindingIds }) });
            if (correction?.kind === 'settled') return;
            if (refreshing) await verifyRefreshStage(this, job);
            let result: StageResult | null = correction?.result ?? harnessResult;
            if (!result && job.stage === 'review' && job.technicalReviewWriter && ordinaryWriter(this.store, job) &&
                job.technicalReviewWriter.candidate.head === job.head) {
                preflight.guard();
                preserveDisposition = true;
                await runTechnicalReview(this, job, root, beforeWorkers, reviewInputs =>
                    deliveryTask({ store: this.store, project, job, root, issue, instructions, policyInstruction, discoveryNote,
                        technicalPhase, recoveredFindingIds, reviewInputs }), 60 * 60 * 1000, STAGE_STALL_LIMIT_MS);
                return;
            }
            if (!result) {
                if (recoveredBoard) await recoveredBoard.verify(true);
                if (retryBoard) await retryBoard.verifyWorker();
                preflight.guard();
                if (role === 'developer') recordWait = accountQuotaWait(this.store, job,
                    pickupWriter && (wait => pickupWriter.retainQuotaMove(wait, beforeWorkers)));
                if (pickupWriter) await pickupWriter.claimWorker();
                const task = deliveryTask({ store: this.store, project, job, root, issue, instructions, policyInstruction, discoveryNote, technicalPhase, recoveredFindingIds });
                if (role === 'developer') publishedWriter = publishedWriterInvocation(this.store, job);
                workerDispatched = true;
                result = await this.engine.agents.run(role, task, ResultSchema, { technicalReviewWriter: job.stage === 'implement' && ordinaryWriter(this.store, job), officeQA: job.stage === 'validate', artifactsRoot: root, cwd: job.worktree || project.repo, readOnly: ['review', 'lead-pr'].includes(job.stage), ticket: job.key, stage: `github-${job.stage}`, requestId: job.id, enqueuedAt: job.requestedAt, timeout: qaTimeLimit(job.stage === 'validate', job.approach) ?? 60 * 60 * 1000, inactivityTimeout: STAGE_STALL_LIMIT_MS });
                publishedWriter = undefined;
                recordWait = undefined;
            }
            const origin = originClaim ? refusalOrigin(this.store, job.id, beforeWorkers, originClaim) : undefined;
            if (await repeatRefusal(this, this.jobs.find(item => item.id === job.id) || job, origin, result)) {
                preserveDisposition = true;
                return;
            }
            if (pickupDisplaced() || writerDisplaced()) {
                preserveDisposition = true;
                return;
            }
            if (job.stage === 'validate' && !harnessResult) saveQAReport(result, officeQADirectory(root, 'validate', job.steps.filter(s => s.stage === 'validate').length), root);
            try { assertDeliveryMayMutate(this.store, this.jobs, job, expectedHead); }
            catch (error) {
                job.steps.push({ stage: 'superseded-stage-result', result: structuredClone(result) });
                throw new Error('Delivery authority changed after execution; result retained for reconciliation', { cause: error });
            }
            if (refreshing) { await acceptRefreshStage(this, job, result, beforeWorkers); return; }
            const disposition = await acceptStageResult.call(this, { officeQA: job.stage === 'validate' && job.qaProtocol === 'office-v1' && !harnessResult, job, result, project, root, issue, role, continuation, reviewStart, inputSha256, beforeWorkers, candidateAtStart, technicalPhase,
                dependencyStores: stores, candidateBaseAtStart, refusalCheckout, refusalOrigin: origin, writerCheckout, markerCorrection: correction?.acceptance, recoveredKnowledge: reacceptedQA ? job.qaGateRefusal?.workerKnowledge : undefined });
            if (disposition === 'observed') { preserveDisposition = true; return; }
            if (disposition === 'retained') return;
            retireRefusedQA(job);
        }
        catch (error) {
            if (publishedWriter && !publishedWriter.owns() || error instanceof WikiInventoryClaimDisplaced) {
                preserveDisposition = true;
                return;
            }
            if (error instanceof ConflictingRefusal) { preserveDisposition = true; throw error; }
            const parkFailure = error instanceof RefusalPickupParkFailure ? error : undefined;
            if (parkFailure ? !pickupClaim || !parkFailure.ownsBlockedJob(this.store, job, pickupClaim) : pickupDisplaced()) {
                preserveDisposition = true;
                return;
            }
            if (parkFailure) error = parkFailure.cause;
            if ((blockedEpisode || boardAdmission) && !(blockedEpisode && blockedEpisode.writerClaim) && !boardAdmission?.boardBlockWriterClaim) {
                const restored = restoreBlockedDecision(this.store, job, String(error), 'claim');
                const claim = currentReviewAssignment()?.claim;
                if (restored || job.status !== 'working' || job.stage !== 'update-base' ||
                    this.jobs.find(current => current.id === job.id) !== job || !claim || claim.work.id !== job.id ||
                    !this.store.activeClaims().some(current => current.id === claim.id && current.status === 'running')) {
                    preserveDisposition = true;
                    return;
                }
                if (boardAdmission && boardAdmission === completedBoardContinuation(this.store, job)) boardAdmission.boardBlockRefusal ??= String(error);
            }
            if (writerDisplaced()) {
                preserveDisposition = true;
                return;
            }
            if (error instanceof WriterHandoffDisplaced && job.stage === 'implement' && this.store.activeClaims().some(claim => claim.id === writerClaim?.id && claim.status === 'stopping')) {
                const step = job.steps.at(-1);
                if (step?.stage === 'implement') step.stage = 'superseded-stage-result';
            }
            if (preserveDisposition) throw error;
            if (preflight.displaced(error)) { preserveDisposition = true; return; }
            if (error instanceof QuotaWait && recordWait) {
                publishedWriter = undefined;
                const disposition = recordWait(error);
                if (!(disposition instanceof Error)) {
                    preserveDisposition = disposition === 'displaced';
                    return;
                }
                error = disposition;
            }
            if (publishedWriter && !(error instanceof QuotaWait || error instanceof PublishedTargetMoved || error instanceof ReleaseMarkerRefusal)) {
                const stop = await captureFailedCandidate(publishedWriter, error, this.execute);
                if (!stop()) { preserveDisposition = true; return; }
                noteDeliveryStop(this.store, job, error, this.store.clock.now());
                this.store.emit('github-delivery-blocked', shortSummary(job.detail), 'pm', job.key);
                return;
            }
            const claimedPark = job.parked;
            job = this.jobs.find(current => current.id === job.id) || job;
            const claim = currentReviewAssignment()?.claim;
            if (job.status === 'working' && job.stage === 'lead-pr' && job.parked === claimedPark && claimedPark?.metadata?.recheck &&
                claim?.work.id === job.id && this.store.activeClaims().some(active => active.id === claim.id && active.status === 'running'))
                delete claimedPark.metadata.recheck;
            if (error instanceof AttestedCloseoutWait && job.stage === 'closeout' && !this.store.state.paused) {
                job.status = 'watching';
                job.detail = error.message;
                delete job.stop;
                this.store.save();
                return;
            }
            if (error instanceof FreshMergeReview && job.stage === 'lead-pr' && job.status === 'queued') return;
            const waiting = checksReadAgain(error) && job.stage === 'merge' && !job.mergeAttempt && !this.store.state.paused;
            job.status = this.store.state.paused ? 'interrupted' : waiting ? 'watching' : 'blocked';
            delete job.failedCheckDiagnosis;
            job.detail = error instanceof CurrentChecksFailed ? selectedFailureSummary(error, this.store.project.repository) : String(error);
            // Only a job kept watching is labelled a provider wait; the same read anywhere else is a stop like any other.
            job.stop = stopReason(waiting && error instanceof CheckStillFinishing ? new CurrentChecksWait(error.message) : error, this.store.state.paused, this.store.clock.now());
            if (job.refusalPickup && !job.refusalPickup.dispatched && job.stage === 'implement' &&
                job.refusalPickup.step === job.steps.length - 1) {
                job.stop.implementRefusalStep = job.refusalPickup.step;
                delete job.refusalPickup;
            }
            // A release-marker refusal, or a correction it interrupted, waits on a person and outranks a pause.
            const proof = preflight.evidence(error);
            if (proof && job.stop.kind === 'transient') {
                job.stop.basePreflight = proof;
                if (job.retry?.binding?.claim === proof.claim) exhaustBasePreflight(job);
            } else if (retryBoard && !workerDispatched) exhaustBasePreflight(job);
            await persistMarkerStop(this, job, error);
            stopRefresh(job, error, this.store.clock.now().toISOString());
            retainDraftFailure(job, error, this.store.clock.now().toISOString());
            noteDeliveryStop(this.store, job, error, this.store.clock.now());
            this.store.emit(waiting ? 'github-checks-waiting' : 'github-delivery-blocked', shortSummary(job.detail), 'pm', job.key);
        }
        finally {
            if (!preserveDisposition) {
                if (job.stage === 'merge' && this.store.state.agents.find(a => a.id === 'lead')?.activity === 'working')
                    this.store.agent('lead', { activity: 'idle', ticket: '', task: 'Merge preflight finished; see the ticket outcome', lastOutcome: { ticket: job.key, status: job.status, summary: shortSummary(job.detail), at: new Date().toISOString() } });
                job.updatedAt = new Date().toISOString();
                this.store.save();
            }
        }
    }
}
