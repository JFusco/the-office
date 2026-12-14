import { isDeepStrictEqual } from 'node:util';
import { workKey, type WorkClaim } from '../../src/contracts/work';
import type { TicketJob } from '../../src/shared';
import { eligibleForPlanRecovery } from '../delivery/harness/delivery-authority';
import type { GitHubDelivery } from '../delivery/pipeline/github-delivery';
import { canProposePlan, rejectedPlanBinding, unchangedPlanResult } from '../delivery/pipeline/plan-handoff';
import { planningFindings } from '../delivery/pipeline/planning-reroute';
import { originalRefusalResult } from '../delivery/pipeline/refusal-worker';
import { assertUnpublishedEffects } from '../delivery/publication/unpublished-candidate';
import { deliveryInputSha256 } from '../github/github-context';
import { inspectRejectedPlan } from '../incidents/action-planning';
import { digest } from '../store/readback-evidence';
import type { Store } from '../store/store';
import { ResultSchema } from '../workers/stage-result-schema';
import { completedResult } from '../workers/worker-completion';
import type { Outcome } from './recovery-journal';

/** A discarded result may be recovered only from the original assignment and its sealed completion. */
function proposal(store: Store, job: TicketJob) {
    const workers = (store.state.workLog ?? []).filter(w => w.requestId === job.id && w.lane === 'delivery');
    const [worker] = workers;
    if (workers.length !== 1 || worker.ticket !== job.key || worker.role !== 'developer' ||
        worker.stage !== 'github-implement' || worker.status !== 'completed' || !worker.sessionId || !worker.claimId ||
        store.state.workLog?.some(w => w !== worker && (w.id === worker.id || w.sessionId === worker.sessionId))) return;
    const work = { kind: 'delivery' as const, id: job.id, projectId: store.project.id };
    const entry = store.db.prepare('SELECT body FROM work_claims WHERE id=? AND work_key=? AND status=?')
        .get(worker.claimId, workKey(work), 'completed');
    const claim: WorkClaim | undefined = entry && JSON.parse(String(entry.body));
    if (!claim || claim.id !== worker.claimId || !isDeepStrictEqual(claim.work, work) || claim.stage !== 'implement' ||
        claim.lane !== 'delivery' || claim.status !== 'completed' || store.activeClaims().some(c => workKey(c.work) === workKey(work))) return;
    const saved = completedResult(store, worker);
    if (!saved || saved.bytes.length > 1048576) return;
    const result = ResultSchema.safeParse(JSON.parse(saved.bytes.toString('utf8')).result).data;
    if (!result || result.outcome !== 'reroute' || !isDeepStrictEqual(result.approach, job.approach) ||
        !originalRefusalResult(store, job, worker.id, result) || !unchangedPlanResult(job, result)) return;
    const counts = planningFindings(result.findings, true);
    if (!counts.advisory || counts.blocking || counts.unknown ||
        job.stop?.planningReroute && !isDeepStrictEqual(counts, job.stop.planningReroute)) return;
    return { result, workerId: worker.id, nativeResultSha256: digest(result) };
}

export async function restartPlanning(delivery: GitHubDelivery, id: string, reservation: string, current: () => boolean,
    commit: (receipt: Outcome) => void): Promise<Outcome> {
    const { store } = delivery, job = delivery.jobs.find(j => j.id === id);
    const held = { state: 'held', reason: 'No matching sealed advisory-only proposal. Keep the original planning stop.' } as const;
    if (!job || !inspectRejectedPlan(store, job) || !canProposePlan(store.project, job) ||
        !eligibleForPlanRecovery(store, job, reservation) || !current()) return held;
    const original = proposal(store, job);
    if (!original) return held;
    const before = digest([job, original, deliveryInputSha256(store, job.key)]);
    const issue = await delivery.api('issues/' + Number(job.key.slice(3)));
    const planningSha256 = await rejectedPlanBinding(delivery, job, issue, original.result);
    return store.transaction(() => {
        if (!current() || !eligibleForPlanRecovery(store, job, reservation) || !job.stop || delivery.jobs.find(j => j.id === id) !== job ||
            digest([job, proposal(store, job), deliveryInputSha256(store, job.key)]) !== before)
            throw Error('Recovery evidence or authority changed');
        assertUnpublishedEffects(store, job);
        job.steps.push({ ...original, planningSha256, stage: 'plan', rejectedPlan: { stop: job.stop, detail: job.detail } });
        delete job.stop;
        job.status = 'queued';
        job.stage = 'review';
        job.detail = 'Overlord verified the rejected proposal. Independent Lead review is required before implementation.';
        const receipt = { state: 'verified', reason: 'Queued one independent plan review. No implementation approval granted.',
            proof: digest([before, planningSha256]) } as const;
        commit(receipt);
        return receipt;
    });
}
