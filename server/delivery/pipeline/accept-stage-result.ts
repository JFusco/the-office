import { publisherResult } from '../recovery/publisher/verify';
import { captureWikiAdoption, hasWikiContinuation, verifyWikiResult } from '../recovery/wiki-base/verify';
import { readAttestedLeadResult } from '../publication/attested-lead-result';
import { currentAttestedRecheck } from '../publication/attested-metadata-state';
import { repeatRefusal, refusalOrigin, retainBlockedRefusal } from './blocked-implement-refusal';
import type { DependencyStores } from './dependencies';
import { acceptRecoveredBaseUpdate, verifyRecoveredBaseUpdate } from '../recovery/board-preflight-result';
import { prepareWriterHandoff } from './technical-review/writer-handoff';
import { quotaWriterReview } from './quota-writer-review';
import { currentBoundWorker, readBoundResult } from '../attempts/bound-result';
import { officeQAEvidenceGap } from '../../qa/report-evidence';
import type { WorkerKnowledgeLink } from '../../../src/contracts/knowledge-outcomes';
import { captureWorkerKnowledge } from '../../knowledge/outcomes/worker-result';
import { learnPRCorrection, reviewedDescription } from '../../knowledge/pr-correction';
import { captureLearning } from '../../knowledge/learning-events';
import { acceptFeatureReview } from '../../features/stage-acceptance';
import {completedExecution} from '../../workers/worker-completion';
import { teamReviewedHead, mergeAuthorized } from '../readiness/team-review';
import { harnessMayMerge } from '../readiness/merge-ceiling';
import { assertScopeRepairResumeFindings } from '../recovery/scope-repair/scope-repair-resume';
import { handoffSavedPrerequisites, savedPrerequisiteFindingsResolved, savedPrerequisiteJobEligible } from '../recovery/implementation/saved-prerequisite-handoff';
import { routeReadyPostConflictPublication } from '../recovery/preparation/post-conflict-preparation';
import {enqueueRequest} from '../../scheduling/enqueue-request';
import { conflictOnlyAssessment } from '../repairs/conflict-repair';
import { holdReason } from '../../office/project-holds';
import { handsOff, harnessDelivers } from '../harness/scope';
import { acceptPlanRequest, planningRequest, proposedPlan } from './plan-handoff';
import { planningCheckFailed, planningHoldError } from './stop-reason';
import { REROUTE_FINDINGS } from './planning-reroute';
import { approachApplies } from './approach-applies';
import { findingsBlock, OPEN_FINDINGS_STOP } from '../findings/advisory';
import { unownedFinding } from '../findings/unowned-findings';
import { withoutReviewAdvisories } from '../findings/review-advisories';
import { needsDecision, park } from '../parking/park';
import { repairDispositions, revisedRepair, retainRepairEvidence } from '../repairs/delivery-repairs';
import { discoveryReviewSatisfied } from '../recovery/implementation/discovery-recovery';
import { recoveredFindingsResolved } from '../recovery/implementation/implementation-recovery';
import { recoveredFindingGaps, recoveredFindingsError } from '../recovery/implementation/recovered-finding-gaps';
import { deliveryInputSha256 } from '../../github/github-context';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Store } from '../../store/store';
import type { TicketJob, StageResult, Role } from '../../../src/shared';
import { recordJobApproach, acceptConflictRepair, assertRecoveredImplementationApproach } from './approach';
import { containedFile } from '../../jira-azure/workflow';
import { implementationContinuationDecision, negativeTechnicalReview } from '../recovery/implementation/implementation-continuation';
import { recordTechnicalBudget } from '../../knowledge/record-trigger';
import {publishedDraftConflictCandidate,reconcilePublishedDraftConflict} from '../recovery/preparation/published-draft-conflict';
import { continuationWorkerProof, continuationReviewArtifacts, assertContinuationWorker } from '../recovery/implementation/continuation-evidence';
import { artifact, digest } from '../../store/readback-evidence';
import { currentAssignment } from '../../workers/assignment-context';
import { draftCommentOmitted, linkDraftIssue } from '../publication/link-draft-issue';
import { assertDraftHandoffPR } from '../recovery/preparation/read-draft-handoff';
import { readPublication } from '../publication/read-command';
import { isDeepStrictEqual } from 'node:util';
import { evaluatePRMetadata } from '../publication/metadata-admission';
import { dispatchLeadAssessment } from './dispatch-lead-assessment';
import { metadataAppliesToHead } from '../publication/metadata-context';
import { acceptMetadataReview } from '../publication/metadata-review';
import type { GitHubDelivery } from './github-delivery';
import { hasUncertainEffects } from './uncertain-effects';
import { pendingPreparationCheck } from '../readiness/preparation-checks';
import { deliveryNextStage } from './delivery-next-stage';
import { closeoutReceipt } from '../closeout/closeout-receipt';
import { returnMarkedCandidate, type WriterCheckout } from '../publication/return-marked-candidate';
import { checkContinuationAdoption, checkWriterAdoption, revalidateWriterAdoption } from '../publication/marker-adoption';
import { acceptCorrection } from '../publication/accept-correction';
import { assertMappedCheckout, type CorrectionAcceptance } from '../publication/marker-correction-task';
import { unresolvedWorkerFailure } from './unresolved-worker';

export interface StageContext { officeQA?: boolean; job: TicketJob; result: StageResult; project: Store['project']; root: string; issue: any; role: Role; continuation: Awaited<ReturnType<GitHubDelivery['continuationGuard']>> | undefined; reviewStart: any; inputSha256: string; beforeWorkers: Set<string>; candidateAtStart: string; technicalPhase: boolean;
    dependencyStores?: () => DependencyStores; candidateBaseAtStart?: string; refusalOrigin?: ReturnType<typeof refusalOrigin>;
    /** The checkout an ordinary opted-in implement writer started from (`publication/return-marked-candidate.ts`). */
    refusalCheckout?: string;
    writerCheckout?: WriterCheckout;
    /** Set for the implement result the harness derived from a verified release-marker correction. */
    markerCorrection?: CorrectionAcceptance; recoveredKnowledge?: WorkerKnowledgeLink }
/** A passed result vetoed by open findings names them, never its success summary; the cause marks the harness's own wording. */
const openFindingsStop = (blocking: StageResult['findings']) => new Error(`${OPEN_FINDINGS_STOP}: ${blocking.map(f => f.id).join(', ')}`, { cause: OPEN_FINDINGS_STOP });
/** Validates and applies one stage result: identity fences, proofs, parking, repairs, gates and the next stage. */
export async function acceptStageResult(this: GitHubDelivery, context: StageContext): Promise<void | 'observed' | 'retained'> {
    const { job, result, project, root, issue, role, continuation, reviewStart, inputSha256, beforeWorkers, candidateAtStart, technicalPhase } = context;
    const assertWikiAdoption = captureWikiAdoption(this,job,result);
    if (await repeatRefusal(this, this.jobs.find(current => current.id === job.id) || job, context.refusalOrigin, result)) return 'observed';
    const originalStage = job.stage;
    const subject = { kind: 'job', id: job.id } as const;
    if (this.jobs.find(current => current.id === job.id) !== job || this.store.state.paused || holdReason(this.store.project, job.key) || candidateAtStart !== JSON.stringify({ id: job.id, stage: job.stage, head: job.head, branch: job.branch, worktree: job.worktree })) {
        job.steps.push({ stage: 'superseded-stage-result', result });
        throw new Error('Delivery ownership, candidate, hold or pause state changed during this stage; result retained for reconciliation');
    }
    let boundWorker, boundProof;
    try {
        boundWorker = currentBoundWorker(this, job, beforeWorkers);
        boundProof = boundWorker ? await readBoundResult(this, job, result, boundWorker, false) : undefined;
    } catch (error) {
        throw planningRequest(this, context) ? planningHoldError(error) : error;
    }
    // A [skip release] package change is returned to its developer before any success write (#617).
    if (await returnMarkedCandidate(this, context)) return;
    const workerKnowledge = captureWorkerKnowledge(this.store, subject, job.key, originalStage, role, beforeWorkers, result, context.recoveredKnowledge);
    const learn = (boundary = false) => captureLearning(this.store, subject, job.key, originalStage, String(job.steps.length), result, result.summary, 'work', boundary, workerKnowledge);
    acceptFeatureReview(this.store, job, result, job.stage, beforeWorkers);
    let nativeProof: { workerId?: string; nativeResultSha256?: string } = {};
    nativeProof = { ...boundProof, ...quotaWriterReview(this.store,job,result,beforeWorkers) };
    let continuationWorker: ReturnType<typeof continuationWorkerProof> | undefined;
    let reviewDiagnostics: ReturnType<typeof continuationReviewArtifacts> = [];
    if (continuation) {
        const workers = (this.store.state.workLog || []).filter(w => !beforeWorkers.has(w.id) && w.requestId === job.id && w.stage === `github-${job.stage}`);
        if (workers.length !== 1 || workers[0].role !== role || !['completed', 'blocked','failed'].includes(workers[0].status)) throw new Error('One actual independent continuation stage worker required');
        continuationWorker = continuationWorkerProof(this.store, job, workers[0], ['review', 'lead-pr'].includes(job.stage), job.worktree);
        if (!isDeepStrictEqual(continuationWorker.result, result) || continuationWorker.assignment.claimId !== currentAssignment()?.claim.id || job.steps.some(s => s.workerId === workers[0].id)) throw new Error('Continuation native result disagrees or worker was reused');
        if (job.stage === 'review') reviewDiagnostics = continuationReviewArtifacts(this.store,job,result);
        if (job.stage === 'review' && !negativeTechnicalReview(result,job) && !result.evidence.some(e => e.kind === 'review' && e.commit === job.head)) throw new Error('Actual current-head independent review evidence required');
        nativeProof = { workerId: workers[0].id, nativeResultSha256: digest(result) };
    }
    if(continuation&&job.implementationContinuation?.phase==='activation'&&result.outcome==='failed'){
        await continuation.verify(result);assertContinuationWorker(this.store,continuationWorker!,job);
        job.steps.push({...nativeProof,stage:job.stage,result:structuredClone(result)});
        job.status='blocked';job.detail='Negative activation result retained. Exact original native/effects readback is required before any source-input repair or retry.';
        enqueueRequest(this.store,'reconcile-activation',job.key,continuationWorker!.worker.id);
        this.store.emit('activation-negative',job.detail,'pm',job.key);return;
    }
    if (job.scopeRepairResumes?.length && ['review','validate'].includes(job.stage)) {
        const workers=(this.store.state.workLog||[]).filter(w=>!beforeWorkers.has(w.id)&&w.requestId===job.id&&w.stage===`github-${job.stage}`);
        // Hands-off: a completed execution with a blocked verdict is still a real verdict; route it instead of hiding it.
        const verdictStatuses=handsOff(this.store)?['completed','blocked']:['completed'];
        if(workers.length!==1||workers[0].role!==role||!verdictStatuses.includes(workers[0].status)||!completedExecution(this.store,workers[0]))throw new Error('One completed actual independent resumed scope-repair worker required');
        const proof=continuationWorkerProof(this.store,job,workers[0],job.stage==='review',job.worktree);
        if(!isDeepStrictEqual(proof.result,result)||proof.assignment.claimId!==currentAssignment()?.claim.id)throw new Error('Resumed independent result/claim differs');
        nativeProof={...nativeProof,workerId:workers[0].id,nativeResultSha256:digest(result)};
    }
    if (job.stage === 'review' && result.commit === job.head && result.evidence.length) {
        const path = resolve(root, `code-review-${job.steps.length}.json`);
        writeFileSync(path, JSON.stringify({ head: job.head, review: result, ...(reviewDiagnostics.length ? { diagnostics: reviewDiagnostics } : {}) }, null, 2));
        result.evidence.push({ id: crypto.randomUUID(), kind: 'review', summary: 'Saved independent candidate review', path, commit: job.head, environment: 'Office code review', url: '', observedAt: new Date().toISOString() });
    }
    if (job.stage === 'validate' && (context.officeQA || result.qa) && result.outcome === 'passed') {
        const gap = officeQAEvidenceGap(withoutReviewAdvisories(this.store, job, result), { key: job.key, head: job.head, stage: 'github-validate', approach: job.approach }, root);
        if (gap) {
            job.steps.push({ ...nativeProof, stage: job.stage, result });
            job.qaGateRefusal = { step: job.steps.length - 1, inputSha256, at: this.store.clock.now().toISOString(),
                workerKnowledge: workerKnowledge && { assignmentId: workerKnowledge.assignmentId, resultSha256: workerKnowledge.resultSha256 } };
            throw new Error(gap);
        }
    }
    const planning = proposedPlan(this, context, nativeProof);
    // A correction's retained approach is applied in its acceptance transaction.
    if (result.approach && !context.markerCorrection && approachApplies(this.store, job, result)) {
        const failedWorker = unresolvedWorkerFailure(this.store.state.workLog, job);
        try {
            if (job.implementationContinuation && (result.approach.review !== 'full' || result.approach.validation === 'developer-checks')) throw new Error('Continuation requires retained full independent review and QA');
            if (job.scopeRepairResumes?.length && (result.approach.review !== 'full' || result.approach.validation === 'developer-checks')) throw new Error('Resumed scope repair requires full independent review and QA');
            if (job.stage === 'implement' && (job.implementationRecovery || job.discoveryRecovery)) {
                result.approach = { ...result.approach,
                    review: result.approach.review === 'full' || job.approach?.review === 'full' ? 'full' : 'focused',
                    validation: result.approach.validation === 'browser' || job.approach?.validation === 'browser' ? 'browser' : 'independent-checks' };
            }
            else assertRecoveredImplementationApproach(job, result.approach);
            recordJobApproach(job, result.approach, role, failedWorker, handsOff(this.store), result);
        }
        catch (error) {
            if (planning) throw planningCheckFailed(error, planning.evidence);
            const disposition = await retainBlockedRefusal(this, context, error, nativeProof);
            if (disposition) return disposition;
            job.steps.push({ ...nativeProof, stage: job.stage, result });
            throw error;
        }
        this.store.emit('team-approach', `${job.key}: ${result.approach.review === 'none' ? 'no separate code review' : result.approach.review === 'focused' ? 'quick code review' : 'full implementation review'} · ${result.approach.reason}`, role, job.key);
    }
    if (job.stage === 'review' && job.repairCycle?.phase === 'diagnosis') {
        job.steps.push({ ...nativeProof, stage: 'repair-diagnosis', result });
        if (deliveryInputSha256(this.store, job.key) !== inputSha256 || hasUncertainEffects('review', result) || result.worktree !== job.worktree || result.branch !== job.branch || !retainRepairEvidence(result, 'repair-diagnosis', root, job.worktree, handsOff(this.store)))
            throw new Error('Revised approach identity, human input or diagnostic evidence is unverified');
        const revised = revisedRepair(job.repairCycle, result, handsOff(this.store));
        if (!revised || revised.phase !== 'repair') throw new Error(result.blocker || 'No permitted changed technical approach was established; Morgan retains the concrete restriction and original repair evidence');
        job.repairCycle = revised; job.stage = 'update-base'; job.status = 'queued';
        job.detail = 'Sam established one changed technical approach. Alex continues the same candidate within the extended bounded window; original counters are retained.';
        learn();
        this.store.emit('delivery-repair-revised', job.detail, 'developer', job.key);
        return;
    }
    const selectedLead = readAttestedLeadResult(this, job, result, beforeWorkers);
    if (selectedLead) {
        const { hold, ...proof } = selectedLead;
        nativeProof = { ...nativeProof, ...proof };
        if (hold) {
            job.steps.push({ ...nativeProof, stage: 'lead-pr', result });
            throw new Error(hold);
        }
    }
    if (result.outcome === 'reroute') {
        if (continuation || job.scopeRepairResumes?.length) throw new Error('Continuation cannot reroute its mandatory independent gates');
        if (!result.approach || result.receipts.length || result.paidRuns !== 0 || !['review', 'validate', 'lead-pr', 'implement'].includes(job.stage))
            throw new Error('A route change must precede work and include a reason, with no effects to replay');
        if (planning) { await acceptPlanRequest(this, context, planning); learn(true); return; }
        if (result.findings.some(f => f.status !== 'verified')) throw new Error(REROUTE_FINDINGS);
        if (job.steps.filter(s => s.result.outcome === 'reroute' && s.result.commit === result.commit).length >= 3)
            throw new Error('Repeated approach changes need team reconciliation before another worker call');
        const reason = result.approach.reason, pickup = job.refusalPickup;
        const spentPickup = job.stage === 'implement' && pickup?.dispatched && pickup.claim && pickup.claim === currentAssignment()?.claim.id;
        const acceptReroute = () => {
            if (spentPickup) delete job.refusalPickup;
            job.steps.push({ ...nativeProof, stage: job.stage, result });
            learn(true);
            this.store.emit('review-route-changed', `${job.key}: ${reason}`, role, job.key);
            job.status = 'queued';
            job.detail = reason;
            if (['review', 'validate'].includes(job.stage))
                job.stage = deliveryNextStage(job);
        };
        if (spentPickup) this.store.transaction(acceptReroute);
        else acceptReroute();
        return;
    }
    if (job.stage === 'review' && !result.approach && job.approach)
        result.approach = job.approach;
    if (!context.markerCorrection) job.steps.push({ ...nativeProof, stage: job.stage, result });
    if (job.skippedStages)
        delete job.skippedStages[job.stage];
    if (job.stage === 'lead-pr' && reviewStart && result.commit === reviewStart.head.sha)
        job.reviewContext = { head: result.commit, issueUpdatedAt: issue.updated_at || '', prUpdatedAt: reviewStart.updated_at || '',
            ...reviewedDescription(this.store, job, result, reviewStart, beforeWorkers),
            ...(reviewStart.publisherTarget && result.outcome === 'passed' && result.prId === job.pr && result.prId === reviewStart.number &&
                result.branch === job.branch && result.branch === reviewStart.head.ref && result.commit === job.head && { publisherTarget: reviewStart.publisherTarget }),
            baseSha: reviewStart.base.sha || '', target: reviewStart.base.ref, step: job.steps.length - 1 };
    if (job.stage === 'lead-pr') job.reviewInputSha256 = inputSha256;
    this.store.save();
    if (deliveryInputSha256(this.store, job.key) !== inputSha256) {
        if (['review', 'lead-pr'].includes(job.stage) && !hasUncertainEffects(job.stage, result) && !job.steps.some(step => hasUncertainEffects(step.stage, step.result))) {
            job.status = 'queued'; delete job.reviewContext;
            job.detail = 'New authenticated human input arrived during the saved read-only assessment; current-head reassessment queued for the scheduler before effects.';
            this.store.emit('delivery-input-reassessment', job.detail, 'lead', job.key);
            return;
        }
        throw new Error('Human delivery inputs changed during this stage; retained result requires reassessment before effects');
    }
    if (hasUncertainEffects(job.stage, result))
        throw new Error('Uncertain external effect; read back original session before continuing');
    if (handsOff(this.store) && needsDecision(result, job)) {
        // A PR merged outside the Office is settled by external-delivery retirement, not by a decision comment and a Block move.
        if (job.existingPR && job.pr && await this.mergedOutside(job)) {
            job.status = 'blocked';
            job.detail = `PR #${job.pr} was merged outside this Office delivery; the external read-back retires this handoff.`;
            this.store.save();
            return;
        }
        await park(this, job, result);
        return;
    }
    if(savedPrerequisiteJobEligible(this.store,job)&&result.outcome==='passed'&&result.prerequisites?.length){
        const workers=(this.store.state.workLog||[]).filter(w=>!beforeWorkers.has(w.id)&&w.requestId===job.id&&w.stage===`github-${job.stage}`);
        if(workers.length!==1)throw new Error('One actual original writer required for prerequisite handoff');
        if (workers[0].provider === 'claude') {
            const writer = await prepareWriterHandoff(this, job, result, job.steps.length - 1, beforeWorkers, inputSha256, candidateAtStart);
            await handoffSavedPrerequisites(this, job, workers[0].id, undefined, undefined, undefined, writer);
            return;
        }
    }
    if (continuation) {
        const evidence = result.evidence.filter(e => e.commit === result.commit && containedFile(e.path, root) && (job.stage === 'review' ? e.kind === 'review' : e.kind === 'checks'));
        if (!evidence.length) throw new Error('Continuation exact-head evidence missing');
        const files = evidence.map(e => artifact(this.store, e.path));
        const diagnosticFiles = () => continuationReviewArtifacts(this.store,job,continuationWorker!.result as StageResult);
        const implementationChanged = await continuation.verify(result);
        const decision = implementationContinuationDecision({ ...job, steps: job.steps.slice(0, -1) }, result, implementationChanged);
        if (decision?.exhausted) recordTechnicalBudget(this.store, job);
        if (decision?.action === 'blocked') throw new Error(decision.reason);
        const assertFinal = () => {
            continuation.assertCurrent(); assertContinuationWorker(this.store, continuationWorker!,job);
            const workers = (this.store.state.workLog || []).filter(w => !beforeWorkers.has(w.id) && w.requestId === job.id && w.stage === `github-${job.stage}`);
            if (workers.length !== 1 || workers[0].id !== continuationWorker!.worker.id) throw new Error('Continuation stage worker inventory changed');
            if (!isDeepStrictEqual(diagnosticFiles(),reviewDiagnostics)) throw new Error('Continuation diagnostic evidence changed');
            if (files.some(file => !isDeepStrictEqual(artifact(this.store, file.path), file))) throw new Error('Continuation check/review evidence changed');
        };
        if (decision) {
            await checkContinuationAdoption(this, job, result);
            this.store.transaction(() => {
                assertFinal();
                job.implementationContinuation = decision.next;
                job.head = result.commit;
                job.stage = decision.action === 'technical-review' || decision.action === 'acceptance' ? 'review' : 'scope-repair';
                job.candidateRecovery!.findingIds = [...new Set([...job.candidateRecovery!.findingIds, ...decision.next.pendingFindingIds, ...decision.next.repairFindingIds, ...result.findings.map(f => f.id)])];
                job.status = 'queued'; job.detail = decision.reason;
                learn();
                this.store.emit('implementation-continuation', decision.reason, job.stage === 'review' ? 'lead' : 'developer', job.key);
            });
            return;
        }
        // Ordinary acceptance still uses the existing original-finding gates.
        if (!discoveryReviewSatisfied(job, job.stage, result) || !recoveredFindingsResolved(job, job.stage, result) || result.outcome !== 'passed' ||
            result.commit !== job.head || result.findings.some(f => f.status === 'open') || new Set(result.findings.map(f => f.id)).size !== result.findings.length || result.paidRuns !== 0)
            throw new Error(recoveredFindingsError(recoveredFindingGaps(job, job.stage, result), 'Continuation ordinary review/QA has unresolved original or technical findings'));
        this.store.transaction(() => {
            assertFinal(); job.stage = deliveryNextStage(job); job.status = 'queued'; job.detail = result.summary;
            learn();
            this.store.emit('implementation-acceptance-stage', `${job.key}: ordinary independent stage passed; remaining delivery gates retained.`, role, job.key);
        });
        return;
    }
    if (job.stage === 'prepare-pr') {
        if (result.outcome !== 'passed' || result.commit !== job.head || hasUncertainEffects(job.stage, result))
            throw new Error(result.blocker || result.summary || 'PR preparation did not pass');
        const omitted = draftCommentOmitted(this.store, job);
        const p = await this.verifyPR(job, true);
        if (omitted) assertDraftHandoffPR(job, p, project.repository);
        if (p.state !== 'open' || p.head.sha !== job.head)
            throw new Error('Prepared PR state or exact head is unverified');
        const checksPending = await this.preparationChecksPending(job, result);
        const preparationBlocks = (f: StageResult['findings'][number]) => f.status === 'open' && !pendingPreparationCheck(f, checksPending) && !unownedFinding(this.store, job, result, f);
        if (findingsBlock(this.store, result.findings, preparationBlocks))
            throw openFindingsStop(result.findings.filter(preparationBlocks));
        const childPages = JSON.parse(await this.execute('gh', ['api', `repos/${project.repository}/pulls?state=open&base=${encodeURIComponent(p.head.ref)}&per_page=100`, '--paginate', '--slurp'], { cwd: project.repo, timeout: 60000 }));
        if (!Array.isArray(childPages) || childPages.flat().some((child: any) => child.base?.ref === p.head.ref))
            throw new Error('Dependent PR bases must be retargeted before merge or branch cleanup');
        if (this.store.state.github) {
            const observed = this.store.state.github.prs.find(pr => pr.number === job.pr);
            if (observed)
                Object.assign(observed, { state: p.state, base: p.base.ref, head: p.head.sha, mergedAt: p.merged_at || '', draft: p.draft, mergeable: p.mergeable ?? null });
        }
        const priorLead = job.steps.filter(s => s.stage === 'lead-pr').at(-1)?.result;
        const rejectedSameHead = priorLead?.commit === job.head && priorLead.outcome !== 'passed';
        if (!omitted && !metadataAppliesToHead(this.store, job) && teamReviewedHead(this.store, job) && !rejectedSameHead && !p.draft && harnessMayMerge(this.store) && mergeAuthorized(this.store, job)) {
            job.stage = 'merge';
            job.status = 'queued';
            job.detail = 'PR prepared. The team already reviewed and verified this exact head, so the guarded merge runs without a second readiness review.';
            learn();
            this.store.emit('pr-prepared', `${job.key}: PR prepared; team-reviewed head goes to the guarded merge.`, 'lead', job.key);
            return;
        }
        job.stage = 'lead-pr';
        job.status = 'queued';
        job.detail = 'PR metadata and dependent bases verified; Sam will assess current-head checks and the final diff.';
        learn();
        this.store.emit('pr-prepared', `${job.key}: PR metadata prepared; current-head review queued.`, 'lead', job.key);
        return;
    }
    if (job.stage === 'lead-pr') {
        const metadata = await evaluatePRMetadata(this, job, result, inputSha256, reviewStart);
        if (metadata.route === 'takeover') { learn(); return; }
        const attested = currentAttestedRecheck(job);
        if (attested && !attested.consumedBy)
            throw new Error(metadata.route === 'ineligible' ? metadata.reason : 'The operator-selected body has not been admitted');
        if (metadataAppliesToHead(this.store, job)) {
            await acceptMetadataReview(this, job, result, beforeWorkers);
            if (['blocked', 'failed'].includes(result.outcome) && result.resolution?.kind === 'source-repair') {
                job.status = 'watching';
                if (await this.queueCIRepair(job)) { learn(); return; }
                job.status = 'working';
                if (await this.queueSourceRepair(job, result, root)) { learn(); return; }
            }
            await this.finishLeadReview(job, result);
            learn(); return;
        }
        if (await dispatchLeadAssessment(this, job, result, root, metadata)) learn();
        return;
    }
    if (hasWikiContinuation(this.store,job)) {
        if (job.repairCycle || result.resolution?.kind === 'source-repair')
            throw new Error('The approved wiki continuation cannot enter source repair');
    } else if (await this.queueSourceRepair(job, result, root)) { learn(); return; }
    if (!discoveryReviewSatisfied(job, job.stage, result))
        throw new Error(recoveredFindingsError(recoveredFindingGaps(job, job.stage, result), 'Discovery continuation requires independent disposition of each original finding'));
    if (!recoveredFindingsResolved(job, job.stage, result)||!savedPrerequisiteFindingsResolved(job,job.stage,result))
        throw new Error(recoveredFindingsError(recoveredFindingGaps(job, job.stage, result)));
    if (job.repairCycle && job.repairCycle.phase !== 'diagnosis' && ['update-base', 'review', 'validate'].includes(job.stage) && !repairDispositions(job.repairCycle, result, job.stage === 'validate', handsOff(this.store)))
        throw new Error('Repair must retain every original finding and its explicit current-head disposition');
    if(result.outcome==='passed')assertScopeRepairResumeFindings(this.store,job,job.stage,result);
    const openBlocks = (f: StageResult['findings'][number]) => f.status === 'open' && !(['update-base', 'draft'].includes(job.stage) && f.id === 'draft-blocks-merge') && !(job.stage === 'implement' && f.advisory === true && job.approach?.review !== 'none') && !unownedFinding(this.store, job, result, f);
    // Verdict stages are advisory for hands-off projects; a draft publication's findings describe its technical state.
    // An implement writer's own advisory notes do not veto its passed result while the approach keeps a technical review
    // to judge them; with review=none they block as any open finding does. On a project that is not hands-off, a finding
    // another stage settles does not veto either.
    if (result.outcome !== 'passed' || (job.stage === 'draft' ? result.findings.some(openBlocks) : findingsBlock(this.store, result.findings, openBlocks)))
    {
        const published=job.stage==='draft'?publishedDraftConflictCandidate(this.store,job,true):undefined;
        if(published){await reconcilePublishedDraftConflict(this,job,published.work.id);return;}
        if (result.outcome === 'passed') throw openFindingsStop(result.findings.filter(openBlocks));
        throw new Error(result.blocker || result.summary || 'Stage did not pass');
    }
    if (!/^[a-f0-9]{40}$/i.test(result.commit))
        throw new Error('Exact candidate commit is missing');
    if (!['implement', 'scope-repair', 'update-base'].includes(job.stage) && (job.stage === 'closeout' ? job.mergeCommit : job.head) && (job.stage === 'closeout' ? job.mergeCommit : job.head) !== result.commit)
        throw new Error('Candidate changed since independent review');
    if (!result.evidence.some(e => e.commit === result.commit && containedFile(e.path, root) && (['review'].includes(job.stage) ? e.kind === 'review' : ['implement', 'scope-repair', 'validate'].includes(job.stage) ? e.kind === 'checks' : true)))
        throw new Error('Saved current-commit evidence is missing');
    if (job.stage === 'closeout') {
        const p = await this.verifyPR(job, true), closed = await this.api(`issues/${issue.number}`);
        const board = await this.engine.github.board();
        if (!p.merged_at || p.merge_commit_sha !== job.mergeCommit || closed.state !== 'closed' || !board || board.error || board.items.find(i => i.number === issue.number && i.repository === project.repository)?.status !== 'Done' || !['issue-close', 'issue-comment', 'board-status'].every(action => closeoutReceipt(result, action, issue.html_url, project.githubProject?.url || '')))
            throw new Error('Issue closure and Done lane read-back are incomplete');
        if (this.store.state.github) {
            this.store.state.github.board = board;
            const issue = this.store.state.github.issues.find(i => i.key === job.key);
            if (issue)
                issue.state = 'closed';
        }
        const ticket = this.store.ticket(job.key);
        ticket.status = 'closed';
        ticket.stage = 'complete';
        ticket.activity = 'idle';
        learnPRCorrection(this.store, job, p);
        learn(true);
        job.status = 'completed';
        job.detail = job.ciPublisherRecovery?.proof ? 'The original release failure was retained. Successor npm publication and original delivery closeout were verified.' : job.ciFollowupKey ? `Original merge checks failed; repair ${job.ciFollowupKey} merged and passed verification. Issue closure and Done lane verified; original failures retained.` : 'PR merged, merge Actions passed, issue closed, and Done lane verified.';
        this.store.emit('github-closeout', `${job.key}: merged, verified and closed out.`, 'pm', job.key);
        return;
    }
    if (['implement', 'scope-repair', 'update-base'].includes(job.stage)) {
        let recoveredBoard, currentTarget: string | undefined;
        if (['scope-repair', 'update-base'].includes(job.stage) && (result.prId !== (job.pr || 0) || result.worktree !== job.worktree || result.branch !== job.branch))
            throw new Error('Base update must preserve the owned candidate identity');
        if (job.stage === 'scope-repair') {
            if (!job.candidateRecovery || result.findings.some(finding => !job.candidateRecovery!.findingIds.includes(finding.id)) || job.candidateRecovery.findingIds.some(id => !result.findings.some(finding => finding.id === id && finding.status !== 'open')))
                throw new Error('Saved finding identity or resolution is incomplete');
            await this.execute('git', ['merge-base', '--is-ancestor', job.candidateRecovery.head, result.commit], { cwd: job.worktree, readOnly: true });
        }
        if (!result.worktree || result.worktree === project.repo || !result.branch)
            throw new Error('An isolated candidate worktree and branch are required');
        if (harnessDelivers(this.store, job) && job.stage === 'implement' && job.worktree && (result.worktree !== job.worktree || result.branch !== job.branch))
            throw new Error('Implementation must stay in the Office-created worktree and branch');
        const head = (await this.execute('git', ['rev-parse', 'HEAD'], { cwd: result.worktree, timeout: 10000 })).trim();
        if (head !== result.commit)
            throw new Error('Worktree HEAD does not match the candidate');
        if (job.stage === 'update-base' && job.repairCycle?.phase === 'repair')
            await this.execute('git', ['merge-base', '--is-ancestor', job.head, result.commit], { cwd: result.worktree, timeout: 10000, readOnly: true });
        if (job.stage === 'update-base' && job.repairCycle?.phase !== 'repair') {
            if (job.baseRefreshResume)
                await this.execute('git', ['merge-base', '--is-ancestor', job.baseRefreshResume.localHead, result.commit], { cwd: result.worktree, timeout: 10000, readOnly: true });
            recoveredBoard = await verifyRecoveredBaseUpdate(this, job, result.commit);
            if (!recoveredBoard) {
                const base = await this.api(`commits/${project.target}`);
                if (!/^[a-f0-9]{40}$/.test(base.sha || ''))
                    throw new Error('Current main identity is unavailable');
                currentTarget = base.sha;
                await this.execute('git', ['merge-base', '--is-ancestor', base.sha, result.commit], { cwd: result.worktree, timeout: 10000 });
            }
        }
        if (context.markerCorrection) { await assertMappedCheckout(this.execute, job, result, context.markerCorrection); acceptCorrection(this.store, job, result, role, context.markerCorrection, deliveryNextStage, learn); return; }
        if (await checkWriterAdoption(this, context)) await revalidateWriterAdoption(this, context);
        if (boundWorker) await readBoundResult(this,job,result,boundWorker,false);
        const writer = job.stage === 'implement'
            ? await prepareWriterHandoff(this, job, result, job.steps.length - 1, beforeWorkers, inputSha256, candidateAtStart)
            : undefined;
        if (writer) {
            this.store.transaction(() => {
                writer.assertCurrent();
                job.head = result.commit;
                job.worktree = result.worktree;
                job.branch = result.branch;
                job.technicalReviewWriter = writer.binding;
                delete job.technicalReviewCredit;
                learn();
                job.stage = deliveryNextStage(job);
                job.status = 'queued';
                job.detail = result.summary;
            });
            return;
        }
        if (assertWikiAdoption || hasWikiContinuation(this.store,job)) {
            if (!assertWikiAdoption || !await verifyWikiResult(this, job, result, currentTarget || '')) throw Error('The original wiki decision changed');
            await revalidateWriterAdoption(this, context);
            assertWikiAdoption();
        }
        if (job.baseRefreshResume?.publisherDecision) {
            await revalidateWriterAdoption(this, context);
            const approve = await publisherResult(this, job, result, currentTarget);
            approve();
        }
        if (recoveredBoard) return acceptRecoveredBaseUpdate(this, job, result, recoveredBoard, deliveryNextStage, learn);
        if (job.stage === 'update-base' && job.repairReason === 'conflicts')
            acceptConflictRepair(job, result, handsOff(this.store), result.commit);
        job.head = result.commit;
        job.worktree = result.worktree;
        job.branch = result.branch;
        if (job.stage === 'update-base') delete job.baseRefreshResume;
    }
    if (job.stage === 'draft') {
        if (job.pr && result.prId !== job.pr)
            throw new Error('Existing PR identity changed during publication');
        job.pr = result.prId;
        if (!job.pr)
            throw new Error('PR identity is missing');
        const p = await this.verifyPR(job, true, kind => readPublication(this.store, this.execute, job, root, kind));
        job.prUrl = p.html_url;
        if (job.repairCycle?.publishedHead) job.repairCycle.publishedHead = p.head.sha;
        if (!p.draft && !job.repairReason || p.head.sha !== job.head)
            throw new Error('Draft state or exact PR head is unverified');
        await linkDraftIssue(this, job, issue, root);
        this.store.ticket(job.key).prId = job.pr;
        this.store.emit('github-pr-linked', `${job.key} linked to draft PR #${job.pr}; handing off to Sam.`, 'lead', job.key);
        if (await routeReadyPostConflictPublication(this,job,result)) return;
    }
    if (job.repairCycle && job.repairCycle.phase !== 'diagnosis') {
        if (job.stage === 'update-base') job.repairCycle.phase = 'review';
        else if (job.stage === 'review') job.repairCycle.phase = 'verify';
        else if (job.stage === 'validate') job.repairCycle.pendingFindingIds = [];
    }
    learn();
    job.stage = deliveryNextStage(job);
    job.status = 'queued';
    job.detail = result.summary;
}
