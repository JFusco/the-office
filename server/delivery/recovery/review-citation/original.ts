import { isDeepStrictEqual } from 'node:util';
import type { HarnessRequest, TicketJob } from '../../../../src/shared';
import { assertFeatureGate } from '../../../features/enrollment-gate';
import { deliveryInputSha256 } from '../../../github/github-context';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { completedResult } from '../../../workers/worker-completion';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { retiredStageClaim } from '../../harness/retired-stage-claim';
import { subjectEffects } from '../../harness/subject-effects';
import { hasUncertainEffects } from '../../pipeline/uncertain-effects';
import { assertAutomationEffects } from '../../readiness/automation-effects';
import { stoppedAt, stoppedCardEligible } from '../../stopped-card/eligible';
import { continuationWorkerProof } from '../implementation/continuation-evidence';
import { technicalReviewRecoveryClaim } from '../technical-review/claim';
import { citedSettlement } from './settlement';

/** The sealed reviewer result is evidence of the stop. It can never authorize merge or a writer. */
export function originalCitation(store: Store, job: TicketJob, request: HarnessRequest) {
    const claim = technicalReviewRecoveryClaim(store, job, request), state = store.state.coordination!;
    const step = job.steps.at(-1), context = job.reviewContext, card = job.stoppedCard;
    assertFeatureGate(store, job.key);
    if (store.project.provider !== 'github' || !state.enabled || state.pickup?.enabled === false ||
        !assessDeliveryEligibility(store, job).eligible || !stoppedCardEligible(store, job) ||
        job.stage !== 'lead-pr' || job.status !== 'blocked' || job.stop?.kind !== 'uncertain-effect' ||
        !job.pr || !job.admittedAssignees?.length || job.existingPR || !job.worktree || !job.branch || !/^[a-f0-9]{40}$/.test(job.head) ||
        job.mergeAttempt || job.mergeIntentId || job.mergeCommit || job.prMetadataRepair || job.parked ||
        card?.humanMoved || card && card.phase !== 'released' && (card.phase !== 'commented' || card.stop !== stoppedAt(job)) ||
        state.jobs?.some(j => j !== job && j.status !== 'cancelled' &&
            (j.pr === job.pr || j.key === job.key || j.worktree === job.worktree || j.branch === job.branch)) ||
        store.state.it?.investigations?.some(i => i.source.requestId === job.id && ['working', 'queued'].includes(i.status)) ||
        !context || context.step !== job.steps.length - 1 || context.head !== job.head || context.target !== store.project.target ||
        !/^[a-f0-9]{40}$/.test(context.baseSha) || job.reviewInputSha256 !== deliveryInputSha256(store, job.key) ||
        step?.stage !== job.stage || step.reviewCitation || step.workerId && step.workerId !== request.head ||
        !job.steps.some(s => s.stage === 'update-base' && s.result.outcome === 'passed' && s.result.commit === job.head))
        throw Error('A current, unclaimed PR review stop after the accepted base update is required');

    const log = store.state.workLog ?? [];
    const worker = log.filter(w => w.requestId === job.id && w.stage === 'github-lead-pr').at(-1);
    const result = step.result;
    if (!worker || worker.id !== request.head || worker.role !== 'lead' || worker.provider !== 'codex' ||
        log.some(w => ['running', 'stopping'].includes(w.status) &&
            (w.requestId === request.id || w.requestId === job.id || w.ticket === job.key || w.ticket === 'GH-' + job.pr)) ||
        log.some(w => w !== worker && (w.id === worker.id || w.claimId === worker.claimId ||
            w.requestId === job.id && Date.parse(w.startedAt) > Date.parse(worker.startedAt))) ||
        job.steps.slice(0, -1).some(s => s.workerId === worker.id || s.reviewCitation?.reviewer === worker.id) ||
        result.commit !== job.head || result.worktree !== job.worktree || result.branch !== job.branch ||
        result.prId !== job.pr || result.paidRuns !== 0 || result.outcome === 'reroute' ||
        worker.status !== (result.outcome === 'passed' ? 'completed' : result.outcome) ||
        result.receipts.length !== 1 || !hasUncertainEffects(step.stage, result))
        throw Error('Only one exact historical citation from the latest independent review is eligible');
    const retired = retiredStageClaim(store, job, 'lead-pr', worker.claimId);
    const times = [retired.claimedAt, worker.startedAt, worker.endedAt, job.stop.at, retired.endedAt, request.requestedAt, claim.claimedAt].map(Date.parse);
    const proof = continuationWorkerProof(store, job, worker, true, job.worktree);
    const completed = completedResult(store, worker);
    if (retired.status !== 'completed' || times.some((t, i) => !Number.isFinite(t) || i > 0 && t < times[i - 1]) ||
        !completed || !isDeepStrictEqual(proof.result, result) || step.nativeResultSha256 && step.nativeResultSha256 !== digest(result))
        throw Error('The original read-only reviewer, claim or sealed result changed');
    const settlement = citedSettlement(store, job, worker, result.receipts[0]);
    if (!settlement) throw Error('The cited original operation lacks its exact current settlement');
    // Exclude only this one citation from the ordinary checks, never any persisted Effect.
    assertAutomationEffects(store, { ...job, steps: job.steps.slice(0, -1) });
    const related = log.filter(w => w.requestId === job.id).flatMap(w => [w.id, w.sessionId, w.claimId ?? '']);
    const route = card?.route;
    const cardTargets = route ? [route.item, route.project + ':' + route.item] : [];
    const effects = subjectEffects(store, job, [job.prUrl, store.project.repository + ':' + job.branch,
        ...related, ...cardTargets, request.id, claim.id, settlement.source, settlement.reconciliation], { populatedOnly: true });
    if (effects.some(e => e.status !== 'verified' && !(e.status === 'rejected' && (!e.dispatchedAt ||
        settlement.kind === 'missed-board' && e.id === settlement.source))))
        throw Error('Another related external operation remains unsettled');
    return { settlement, claim: claim.id, execution: completed.sha256, context, input: job.reviewInputSha256,
        binding: digest([job, request, claim, retired, proof, completed.sha256, settlement, effects]) };
}
