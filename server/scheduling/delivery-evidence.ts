import { deliveryVisit } from '../../src/contracts/ticket-progress';
import type { HarnessRequest, TicketJob } from '../../src/shared';
import { resolveDeliveryWork } from '../delivery/harness/delivery-subject';
import type { Store } from '../store/store';

// Recovery workers keep the job as their requestId. Their claim names the exact recovery request.
const readers: Record<string, string[]> = {
    'reconcile-validation': ['validation-readback'],
    'reconcile-implementation': ['implementation-readback'],
    'reconcile-activation': ['activation-readback', 'source-config-readback'],
    'reconcile-preparation': ['preparation-readback'],
    'reconcile-scope-repair': ['scope-repair-resume-readback'],
    'reconcile-closeout': ['closeout-readback', 'closeout-original-readback'],
};

function originalJob(store: Store, request: HarnessRequest) {
    const subject = resolveDeliveryWork(store, { projectId: store.project.id, kind: 'reconciliation', id: request.id });
    if (subject.kind !== 'job' || subject.request !== request) return;
    const job = subject.job;
    // A read of an old worker on this job is not evidence about a different stage.
    const worker = store.state.workLog?.find(w => w.id === request.head && w.requestId === job.id);
    if (worker && worker.stage !== 'github-' + job.stage && worker.stage !== 'harness-' + job.stage) return;
    return job;
}

/** Observe the native admission. This neither authorizes nor dispatches the request. */
export function bindDeliveryRequest(store: Store, request: HarnessRequest) {
    if (!request.key || !request.action.startsWith('reconcile-')) return;
    const job = originalJob(store, request);
    if (job) request.deliveryVisit = { visit: deliveryVisit(store.project.id, job), id: request.id, action: request.action, head: request.head };
}

/** Correlate a worker to the claim that actually admitted it, including the original stop on entry. */
export function deliveryEvidence(store: Store) {
    const project = store.project.id;
    const claims = store.activeClaims().filter(c => c.status === 'running' && !c.endedAt && c.work.projectId === project);
    const workers = new Map((store.state.workLog || []).filter(w => w.claimId).map(w => [w.claimId, w]));
    const requests = new Map<string, HarnessRequest>();
    for (const request of store.state.coordination?.requests || []) {
        const binding = request.deliveryVisit;
        if (binding && request.id === binding.id && request.action === binding.action && request.head === binding.head)
            requests.set(binding.visit, request);
    }
    return (job: TicketJob) => {
        const direct = claims.find(c => c.work.kind === 'delivery' && c.work.id === job.id && c.stage === job.stage);
        const stop = job.stop?.at ?? (job.status === 'working' ? direct?.deliveryStop : undefined);
        const visit = deliveryVisit(project, job, stop);
        const saved = requests.get(visit);
        const request = saved && originalJob(store, saved) === job ? saved : undefined;
        const recovery = request?.status === 'working' && claims.find(c => c.work.kind === 'reconciliation' &&
            c.work.id === request.id && c.stage === request.action);
        const claim = direct?.deliveryVisit === visit ? direct : recovery || undefined;
        const run = claim && workers.get(claim.id);
        const worker = claim && run && run.ticket === job.key && run.lane === claim.lane &&
            Date.parse(run.startedAt) >= Date.parse(claim.claimedAt) &&
            (claim === direct ? run.requestId === job.id && ['github-' + job.stage, 'harness-' + job.stage].includes(run.stage)
                : request && run.requestId === job.id && readers[request.action]?.includes(run.stage)) ? run : undefined;
        const board = stop && job.boardUpdates?.some(b => b.status === 'verified' && b.stage === job.stage &&
            b.head === job.head && Date.parse(b.at) >= Date.parse(stop));
        const last = job.steps?.at(-1);
        const advanced = !job.stop && last && last.stage !== job.stage && job.head && last.result.outcome === 'passed' &&
            last.result.commit === job.head && last.result.evidence?.some(e => e.commit === job.head);
        const operation = worker?.status === 'failed' || worker?.status === 'interrupted' ? 'The worker attempt ' + worker.status + '.'
            : request?.status === 'blocked' || request?.status === 'interrupted' ? 'Recovery attempt ' + request.status + '.'
            : board ? 'Board move verified. The delivery stage still needs verification.'
            : request?.status === 'completed' || worker?.status === 'completed' ? 'Attempt recorded. The delivery stage has not advanced.'
            : worker?.processId ? 'Operation started.'
            : advanced ? 'The previous stage passed on this revision.' : '';
        return { visit, request, worker, operation, claimed: !!claim, accepted: worker?.status === 'running' && !worker.endedAt };
    };
}
