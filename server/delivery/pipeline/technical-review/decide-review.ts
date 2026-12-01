import { resolve } from 'node:path';
import { needsDecision } from '../../parking/needs-decision';
import { admitTechnicalReviewPark } from '../../parking/technical-review-park';
import { prepareSourceRepair } from '../../repairs/queue-repairs';
import { isDeepStrictEqual } from 'node:util';
import type { StageResult, TicketJob, WorkClaim } from '../../../../src/shared';
import { deliveryInputSha256 } from '../../../github/github-context';
import { holdReason } from '../../../office/project-holds';
import { digest } from '../../../store/readback-evidence';
import { findingsBlock } from '../../findings/advisory';
import { assertDeliveryMayMutate } from '../../harness/guards';
import { handsOff } from '../../harness/scope';
import { requireSavedPrerequisites, savedPrerequisiteFindingsResolved } from '../../recovery/implementation/saved-prerequisite-handoff';
import { assertRecoveredImplementationApproach, recordJobApproach } from '../approach';
import { deliveryNextStage, type GitHubDelivery } from '../github-delivery';
import { quotaWriterReview } from '../quota-writer-review';
import { hasUncertainEffects } from '../uncertain-effects';
import { unresolvedWorkerFailure } from '../unresolved-worker';
import { reviewEvidenceProblem, verifyReviewBytes } from './artifacts';
import type { ReviewCompletion, ReviewDecision, TechnicalReviewAssignment } from './assignment';
import { assertReviewCheckoutStatus, checkoutIdentity, observeReviewCheckout } from './checkout';
import { type CompletionArtifacts, completedReviewResult, readIssuedReview, readReviewResultBytes, reviewLookupEvidence } from './completion';
import { reviewInstructionsSnapshot } from './instructions';
import { readReviewAttempt, recordReviewDecision, type ReviewAttempt } from './receipt-store';
import { claimOwnsReview } from './writer-handoff';

interface ReviewReturn {
    attempt: string;
    claim: WorkClaim;
    completion?: ReviewCompletion;
    result?: StageResult;
    previousWorkers: Set<string>;
}

function safeReviewHistory(result: StageResult): StageResult {
    return { ...structuredClone(result), summary: `Technical review verdict: ${result.outcome}.`, blocker: '',
        evidence: result.evidence.map(item => ({ ...item, summary: '', url: '', environment: '' })),
        findings: result.findings.map(item => ({ ...item, summary: '', expected: '', actual: '' })),
        receipts: result.receipts.map(item => ({ ...item, detail: '' })) };
}

function artifactProblem(name: string, error: unknown) {
    return `${name}-${(error as NodeJS.ErrnoException).code === 'ENOENT' ? 'missing' : 'altered'}`;
}

function issuedMaterialsProblem(root: string, attempt: ReviewAttempt, assignment: TechnicalReviewAssignment, completionArtifacts: CompletionArtifacts) {
    if (!attempt.manifest) return 'manifest-missing';
    if (!attempt.completion) return 'result-missing';
    try { readReviewResultBytes(root, attempt.id, attempt.completion.resultSha256); }
    catch (error) { return artifactProblem('result', error); }
    for (const [name, ref] of Object.entries({ manifest: attempt.manifest, prompt: assignment.prompt, schema: assignment.schema, instructions: assignment.instructions,
        writer: assignment.writer.savedResult, lessons: assignment.lessons, ...completionArtifacts })) {
        if (!ref) continue;
        try { verifyReviewBytes(root, ref); }
        catch (error) { return artifactProblem(name, error); }
    }
    return null;
}

export async function decideTechnicalReview(delivery: GitHubDelivery, job: TicketJob, returned: ReviewReturn): Promise<ReviewDecision> {
    const { store } = delivery, project = store.project.id;
    const load = () => {
        const attempt = readReviewAttempt(store.db, project, returned.attempt);
        if (!attempt || attempt.job !== job.id || attempt.claim !== returned.claim.id ||
            !isDeepStrictEqual(attempt.completion, returned.completion ?? null))
            throw new Error('Conflicting or missing technical review completion identity');
        return attempt;
    };
    const first = load();
    if (first.decision) return first.decision;

    let issued: TechnicalReviewAssignment | undefined;
    let native: StageResult | undefined;
    let completionArtifacts: CompletionArtifacts | undefined;
    let problem = '';
    let observed: ReviewDecision['observed'];
    let checkout: string | undefined;
    let applyRepair: (() => void) | undefined;

    try { issued = readIssuedReview(store.dataRoot, first); }
    catch { problem = first.manifest ? 'invalid-assignment-manifest' : 'assignment-refused-before-launch'; }
    if (returned.result) {
        try { ({ result: native, proof: completionArtifacts } = completedReviewResult(store, first, returned.result)); }
        catch { problem ||= 'invalid-worker-completion'; }
    } else { problem ||= 'worker-completion-unavailable'; }
    if (issued && native && !problem) {
        if (job.savedPrerequisiteHandoff) {
            try { if (!await requireSavedPrerequisites(delivery, job)) problem = 'saved-prerequisites-unverified'; }
            catch { problem = 'saved-prerequisites-unverified'; }
        }
        if (['blocked', 'failed'].includes(native.outcome) && native.resolution?.kind === 'source-repair' && claimOwnsReview(store, job, returned.claim, 'review')) {
            try { applyRepair = await prepareSourceRepair(delivery, job, structuredClone(native), resolve(store.dataRoot, 'ticket-work', job.id)); }
            catch { problem = 'source-repair-preflight-refused'; }
        }
        try { checkout = (await observeReviewCheckout(delivery, issued.writer.candidate)).checkoutSha256; }
        catch { problem ||= 'candidate-checkout-changed'; }
        try {
            const input = await reviewInstructionsSnapshot(delivery, job);
            observed = { humanSha256: input.humanSha256, githubSha256: input.githubSha256, githubObservedAt: input.githubObservedAt };
        } catch { problem ||= 'github-instruction-readback-unavailable'; }
        if (!problem) {
            try { await assertReviewCheckoutStatus(delivery, issued.writer.candidate); }
            catch { problem = 'candidate-checkout-changed'; }
        }
    }

    return store.transaction(() => {
        const attempt = load();
        if (attempt.decision) return attempt.decision;
        const owned = claimOwnsReview(store, job, returned.claim, 'review');
        const result = native;
        const verdict = result?.outcome ?? null;
        const citedInputIds = result?.citedInputIds ?? [];
        const unresolvedWrite = !!returned.result && hasUncertainEffects('review', returned.result);
        const lookup = result ? reviewLookupEvidence(store, attempt.id, citedInputIds) : { digest: null, problem: null };
        const decision: ReviewDecision = { version: 1, at: store.clock.now().toISOString(), disposition: 'declined',
            reason: '', verdict, citedInputIds, lookupSha256: lookup.digest, unresolvedWrite, transition: null, observed };
        if (!owned) {
            decision.disposition = 'superseded';
            decision.reason = 'claim-superseded';
        } else {
            const active = job.technicalReviewWriter;
            const candidate = issued?.writer.candidate;
            const binding = active && job.steps[active.step];
            const candidateCurrent = candidate && candidate.head === job.head && candidate.branch === job.branch &&
                candidate.worktree === job.worktree && candidate.checkoutSha256 === checkout;
            let reason = problem;
            if (store.state.paused || holdReason(store.project, job.key)) reason = 'delivery-paused-or-held';
            else if (issued && !isDeepStrictEqual(issued.writer, active)) reason = 'writer-handoff-changed';
            else if (issued && (!binding || binding.stage !== 'implement' || digest(binding.result) !== active?.resultSha256)) reason = 'writer-result-changed';
            else if (issued && (deliveryInputSha256(store, job.key) !== issued.humanSha256 ||
                observed && observed.githubSha256 !== issued.githubSha256)) {
                decision.disposition = 'superseded';
                reason = 'review-instructions-superseded';
            } else if (!reason && issued && result) {
                try {
                    if (!candidateCurrent || checkoutIdentity(candidate.worktree) !== candidate.checkoutSha256 ||
                        result.commit !== candidate.head || result.branch !== candidate.branch || result.worktree !== candidate.worktree || result.prId !== (job.pr || 0))
                        reason = 'candidate-checkout-changed';
                } catch { reason = 'candidate-checkout-changed'; }
                reason ||= (completionArtifacts ? issuedMaterialsProblem(store.dataRoot, attempt, issued, completionArtifacts) : 'worker-completion-proof-unavailable') ?? '';
                reason ||= reviewEvidenceProblem(store.dataRoot, issued.writer.inputs, citedInputIds.filter(id => !id.startsWith('lookup:'))) ?? '';
                reason ||= new Set(citedInputIds).size !== citedInputIds.length ? 'duplicate-input-citation' : lookup.problem ?? '';
                try {
                    if (!reason) quotaWriterReview(store, job, result, returned.previousWorkers, binding);
                } catch { reason = 'reviewer-independence-unverified'; }
            }
            if (!reason) {
                try { assertDeliveryMayMutate(store, delivery.jobs, job, job.head); }
                catch { reason = 'delivery-authority-refused'; }
            }
            if (unresolvedWrite) reason ||= 'review-reported-unresolved-write';
            if (!reason && result && !savedPrerequisiteFindingsResolved(job, 'review', result)) reason = 'original-findings-unresolved';
            const park = !!result && handsOff(store) && needsDecision(result, job);
            if (!reason && result && result.outcome !== 'reroute' && result.outcome !== 'passed' && !park && !applyRepair)
                reason = 'review-verdict-declined';
            if (!reason && result?.outcome === 'passed' &&
                (findingsBlock(store, result.findings, finding => finding.status === 'open') ||
                !result.evidence.some(item => item.kind === 'review' && item.commit === job.head))) reason = 'review-evidence-or-findings-incomplete';
            if (!reason && result?.outcome === 'reroute' && (!result.approach || result.receipts.length || result.paidRuns !== 0 ||
                result.findings.some(finding => finding.status !== 'verified') ||
                job.steps.filter(step => step.result.outcome === 'reroute' && step.result.commit === result.commit).length >= 3))
                reason = 'review-reroute-refused';
            if (!reason && result?.approach) {
                try {
                    assertRecoveredImplementationApproach(job, result.approach);
                    recordJobApproach(structuredClone(job), result.approach, 'lead', unresolvedWorkerFailure(store.state.workLog, job), handsOff(store), result);
                }
                catch { reason = 'review-approach-refused'; }
            }

            if (!reason && result && (park || applyRepair)) {
                job.steps.push({ stage: 'review', result: safeReviewHistory(result), workerId: attempt.id });
                if (park && admitTechnicalReviewPark(delivery, job, result, attempt.id)) decision.reason = 'review-park-queued';
                else if (applyRepair) { applyRepair(); decision.reason = 'source-repair-queued'; }
                else { job.status = 'blocked'; decision.reason = 'review-park-unavailable'; }
            } else if (!reason && result && active) {
                if (result.approach) recordJobApproach(job, result.approach, 'lead', unresolvedWorkerFailure(store.state.workLog, job), handsOff(store), result);
                const accepted = safeReviewHistory({ ...result, approach: result.approach ?? job.approach });
                const step = job.steps.push({ stage: 'review', result: accepted, workerId: attempt.id }) - 1;
                if (result.outcome === 'passed') job.technicalReviewCredit = { attempt: attempt.id, writerSha256: active.resultSha256, step };
                if (job.skippedStages) delete job.skippedStages.review;
                job.stage = deliveryNextStage(job);
                job.status = 'queued';
                decision.disposition = 'accepted';
                decision.reason = result.outcome === 'reroute' ? 'accepted-review-reroute' : 'accepted-technical-review';
            } else {
                decision.reason = reason || 'review-completion-unavailable';
                if (unresolvedWrite && returned.result) {
                    job.steps.push({ stage: 'review-refused', workerId: attempt.id,
                        result: safeReviewHistory({ ...returned.result, outcome: 'blocked' }) });
                }
                job.status = decision.disposition === 'superseded' && !unresolvedWrite &&
                    !job.steps.some(step => hasUncertainEffects(step.stage, step.result)) ? 'queued' : 'blocked';
            }
            job.detail = `Technical review ${decision.disposition} (${decision.reason}).`;
            job.updatedAt = decision.at;
            if (job.status === 'queued') job.stageEnqueuedAt = decision.at;
            decision.transition = { from: 'review', to: job.stage, status: job.status };
            store.emit('technical-review-decision', `${job.key} · ${job.detail}`, 'lead', job.key);
        }
        recordReviewDecision(store.db, attempt, decision);
        return decision;
    });
}
