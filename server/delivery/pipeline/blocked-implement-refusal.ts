import { isDeepStrictEqual } from 'node:util';
import type { StageResult, TicketJob } from '../../../src/shared';
import { refusalDetail } from '../../../src/work/implement-refusal';
import type { Store } from '../../store/store';
import { digest } from '../../store/readback-evidence';
import { currentAssignment } from '../../workers/assignment-context';
import { assertMayMutate } from '../harness/guards';
import { stopReason } from './stop-reason';
import { requireDeliveryAuthority } from '../harness/delivery-authority';
import { originalRefusalResult } from './refusal-worker';
import { legacyRecovery, harnessDelivers } from '../harness/scope';
import { settleParkWrites } from '../parking/park-writes';
import { needsDecision, park } from '../parking/park';
import { assertRefusalInputs, type Refusal } from '../parking/refusal-binding';
import { claimOwnsReview } from './technical-review/writer-handoff';
import { APPROACH_GUARD_REJECTION } from './approach';
import type { GitHubDelivery } from './github-delivery';
import type { StageContext } from './accept-stage-result';
import { dependencyKey, refusalPrerequisites } from './refusal-prerequisites';

export function refusalOrigin(store: Store, jobId: string, before: Set<string>, claim = currentAssignment()?.claim.id) {
    const fresh = (store.state.workLog || []).filter(w => !before.has(w.id) && w.requestId === jobId &&
        w.stage === 'github-implement' && w.claimId === claim);
    const [worker] = fresh, job = store.state.coordination?.jobs?.find(j => j.id === jobId);
    const proven = fresh.length === 1 && !!claim && job && worker.ticket === job.key && worker.role === 'developer' &&
        worker.lane === 'delivery' && !!worker.sessionId && !!worker.endedAt && ['blocked', 'completed'].includes(worker.status) &&
        store.state.workLog?.filter(w => w.id === worker.id || w.sessionId === worker.sessionId).length === 1;
    return { claim: claim || '', workers: fresh.map(w => w.id).sort(), writer: proven ? worker.id : undefined };
}

type Origin = ReturnType<typeof refusalOrigin>;

/** A late observation belongs to its originating execution even after another stage or claim took over. */
export function observedRefusal(job: TicketJob, origin: Origin | undefined, result: StageResult) {
    if (!origin?.claim) return false;
    const step = job.steps.find(s => s.implementRefusal?.claim === origin.claim &&
        isDeepStrictEqual(s.implementRefusal.workers, origin.workers));
    if (!step) return false;
    if (digest(result) !== step.implementRefusal!.resultSha256)
        throw new ConflictingRefusal('The original execution returned different evidence and requires reconciliation');
    return true;
}
export class ConflictingRefusal extends Error {}

export async function repeatRefusal(delivery: GitHubDelivery, job: TicketJob, origin: Origin | undefined, result: StageResult) {
    if (!observedRefusal(job, origin, result)) return false;
    const index = job.parked?.refusalStep, refusal = index === undefined ? undefined : job.steps[index]?.implementRefusal;
    if (refusal && job.status === 'blocked' && !job.parked!.published && index === job.steps.length - 1 &&
        refusal.claim === origin!.claim && isDeepStrictEqual(refusal.workers, origin!.workers))
        await settleParkWrites(delivery.store, delivery.execute, job);
    return true;
}

/** A job under a recovery, repair, refresh or feature contract of its own: the refusal park leaves its blocked implement alone. */
export function keepsOwnContract(job: TicketJob): boolean {
    return !!(legacyRecovery(job) || job.repairCycle || job.repairReason || job.staleDraftRefresh || job.featureBinding || job.stoppedBaseUpdate);
}

export async function retainBlockedRefusal(delivery: GitHubDelivery, context: StageContext, error: unknown,
    proof: Pick<TicketJob['steps'][number], 'workerId' | 'nativeResultSha256'>): Promise<'retained' | 'observed' | false> {
    const { store } = delivery, { job, result } = context;
    if (!(error instanceof Error) || error.message !== APPROACH_GUARD_REJECTION || job.stage !== 'implement' ||
        result.outcome !== 'blocked' || keepsOwnContract(job) || context.markerCorrection) return false;
    const origin = context.refusalOrigin ?? refusalOrigin(store, job.id, context.beforeWorkers);
    const resultSha256 = digest(result);
    const refusal: Refusal = { claim: origin.claim, workers: origin.workers, resultSha256, inputSha256: context.inputSha256,
        candidate: { ...JSON.parse(context.candidateAtStart), candidateBase: context.candidateBaseAtStart, checkoutSha256: context.refusalCheckout }, reason: error.message };
    const proven = proof.workerId || proof.nativeResultSha256
        ? proof.workerId === origin.writer && proof.nativeResultSha256 === resultSha256
        : origin.writer && originalRefusalResult(store, job, origin.writer, result);
    const writer = proven ? origin.writer : undefined;
    const step = { ...proof, ...(writer && { workerId: writer, nativeResultSha256: resultSha256 }), stage: 'implement', result: structuredClone(result), implementRefusal: refusal };
    const claim = currentAssignment()?.claim;
    const merged = !!(job.existingPR && job.pr && needsDecision(result, job) && await delivery.mergedOutside(job));
    let publish = false, observed = false;
    store.transaction(() => {
        const current = delivery.jobs.find(item => item.id === job.id);
        if (observedRefusal(current ?? job, origin, result) || current !== job ||
            job.stage !== 'implement' || job.status !== 'working' || claim?.id !== origin.claim ||
            claim.stage !== 'implement' || claim.status !== 'running' ||
            !store.activeClaims().some(saved => isDeepStrictEqual(saved, claim))) {
            observed = true;
            return;
        }
        job.steps.push(step);
        try {
            if (!harnessDelivers(store, job)) throw new Error('Hands-off parking is disabled for this delivery');
            requireDeliveryAuthority(store, job);
            if (!writer || !origin.claim) throw new Error('A unique originating developer execution is required');
            assertMayMutate(store, delivery.jobs, job, refusal.candidate.head);
            assertRefusalInputs(store, job, refusal);
            if (merged) {
                job.status = 'blocked';
                job.detail = `PR #${job.pr} was merged outside this Office delivery; the external read-back retires this handoff.`;
                refusal.diagnostic = job.detail;
                refusal.resumed = true;
                return;
            }
            if (job.parked || !needsDecision(result, job)) throw new Error('No eligible new board decision');
            const stores = context.dependencyStores?.();
            if (!stores) throw new Error('The delivery dependency graph is unavailable');
            const accepted = refusalPrerequisites(store, job, job.prerequisites || [], result.prerequisites || [], stores);
            if (!store.project.githubProject) throw new Error('No configured project board');
            const pickup = store.state.coordination?.pickup;
            if (!pickup?.enabled || !pickup.status) throw new Error('No configured pickup lane');
            if (pickup.status.trim().toLowerCase() === 'in progress')
                throw new Error('Configure a pickup lane other than In progress to allow a verified implementation resume');
            refusal.dependencyKeys = accepted.map(dep => dependencyKey(dep, stores));
            refusal.accepted = structuredClone(accepted);
            job.prerequisites = structuredClone(accepted);
            job.parked = { refusalStep: job.steps.length - 1, stage: 'implement', published: false, at: store.clock.now().toISOString(),
                reason: refusalDetail(step), marker: `Office decision ${job.id}:${job.steps.length}`,
                instruction: 'Morgan rechecks the prerequisites. Return the card to the ' + pickup.status + ' pickup lane to resume implementation once they are satisfied.' };
            publish = true;
        } catch (failure) {
            refusal.diagnostic = failure instanceof Error ? failure.message : String(failure);
            const cause = refusal.diagnostic.includes('write is uncertain') ? failure : error;
            const now = store.clock.now();
            job.status = 'blocked';
            job.detail = String(cause);
            job.updatedAt = now.toISOString();
            job.stop = { ...stopReason(cause, store.state.paused, now), implementRefusalStep: job.steps.length - 1 };
            store.emit('github-delivery-blocked', refusalDetail(step), 'pm', job.key);
        }
        store.save();
    });
    if (observed) return 'observed';
    if (publish) {
        try { await park(delivery, job, result, { refusalStores: context.dependencyStores! }); }
        catch (failure) {
            if (claim && !claimOwnsReview(store, job, claim, 'implement')) return 'observed';
            throw failure;
        }
    }
    return 'retained';
}
