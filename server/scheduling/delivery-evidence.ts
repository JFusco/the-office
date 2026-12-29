import { isDeepStrictEqual } from 'node:util';
import { deliveryVisit } from '../../src/contracts/ticket-progress';
import type { HarnessRequest, TicketJob, WorkClaim, WorkTime } from '../../src/shared';
import { bindingChanged } from '../delivery/attempts/retry-binding';
import { resolveDeliveryWork } from '../delivery/harness/delivery-subject';
import { readerStage } from '../delivery/recovery/qa-case/reader';
import { diagnosisReaderStage } from '../delivery/recovery/repair-diagnosis/reserved-reader';
import { digest } from '../store/readback-evidence';
import type { Store } from '../store/store';
import { completedResult } from '../workers/worker-completion';

// Recovery workers keep the job as their requestId. Their claim names the exact recovery request.
const readers: Record<string, string[]> = {
    'resume-discovery': ['discovery-readback'],
    'reconcile-validation': ['validation-readback'],
    'reconcile-implementation': ['implementation-readback'],
    'reconcile-activation': ['activation-readback', 'source-config-readback'],
    'reconcile-preparation': ['preparation-readback'],
    'reconcile-scope-repair': ['scope-repair-resume-readback'],
    'reconcile-closeout': ['closeout-readback', 'closeout-original-readback'],
};

function currentQASelection(job: TicketJob, request: HarnessRequest) {
    const step = job.steps.at(-1);
    return request.qaCaseSelection?.head === job.head && step?.stage === 'validate' &&
        (!step.workerId || step.workerId === request.head) && step.result.commit === job.head &&
        job.qaGateRefusal?.step === job.steps.length - 1 &&
        (!job.qaCaseReadback || job.qaCaseReadback.original === request.head && job.qaCaseReadback.request === request.id);
}

const recoveryStages: Record<string, TicketJob['stage'][]> = {
    'reconcile-validation': ['validate'],
    'reconcile-implementation': ['implement'],
    'resume-discovery': ['implement'],
    'reconcile-preparation': ['draft', 'prepare-pr'],
    'reconcile-scope-repair': ['scope-repair'],
    'reconcile-closeout': ['closeout'],
    'reconcile-review': ['review', 'lead-pr'],
};

function originalJob(store: Store, request: HarnessRequest) {
    const subject = resolveDeliveryWork(store, { projectId: store.project.id, kind: 'reconciliation', id: request.id });
    if (subject.kind !== 'job' || subject.request !== request) return;
    const job = subject.job, stagesForRequest = recoveryStages[request.action];
    if (stagesForRequest && !stagesForRequest.includes(job.stage)) return;
    if (job.status === 'completed' || !job.stop && !job.parked && !job.stoppedCard && job.status !== 'interrupted' && job.status !== 'blocked') return;
    // The native resolver already checks card, metadata, revision and source-config subjects.
    if (request.action === 'reconcile-pr-metadata')
        return request.prMetadataRecovery?.parkAt === job.parked?.at ? job : undefined;
    const workers = store.state.workLog || [];
    const original = workers.find(w => w.id === request.head && w.requestId === job.id && w.ticket === job.key);
    if (!original) return job;
    const stages = request.action === 'reconcile-validation' ? ['github-validate', 'github-major-checks', 'harness-validate'] :
        ['github-' + job.stage, 'harness-' + job.stage];
    const latest = workers.filter(w => w.requestId === job.id && w.ticket === job.key && stages.includes(w.stage)).at(-1);
    if (original !== latest || original.status === 'running' || original.status === 'stopping' ||
        request.action === 'reconcile-validation' &&
            (original.stage !== 'github-validate' || request.qaCaseSelection && !currentQASelection(job, request))) return;
    return job;
}

/** Observe the native admission. This neither authorizes nor dispatches the request. */
export function bindDeliveryRequest(store: Store, request: HarnessRequest) {
    if (!request.key || !(request.action.startsWith('reconcile-') || request.action === 'resume-discovery')) return;
    const job = originalJob(store, request);
    if (job) request.deliveryVisit = { visit: deliveryVisit(store.project.id, job), id: request.id, action: request.action, head: request.head };
}

function metadataWorker(job: TicketJob, run: WorkTime, claim: WorkClaim) {
    const repair = job.prMetadataRepair;
    return run.stage === 'github-pr-metadata-assessment' && run.role === 'lead' &&
        repair?.assessmentClaimId === claim.id && repair.binding.projectId === claim.work.projectId &&
        repair.binding.jobId === job.id && repair.binding.key === job.key && repair.binding.head === job.head;
}

function directStage(job: TicketJob, run: WorkTime, claim: WorkClaim) {
    if (run.stage === 'github-' + job.stage || run.stage === 'harness-' + job.stage) return true;
    switch (run.stage) {
        case 'plan-review':
            return job.stage === 'review' && run.role === 'lead' && !job.head && job.steps[0]?.stage === 'plan';
        case 'github-major-checks':
            return job.stage === 'validate' && run.role === 'qa';
        case 'github-major-review':
            return job.stage === 'lead-pr' && run.role === 'lead';
        case 'ci-recovery':
            return job.stage === 'ci-recovery' && run.role === 'pm' && !!job.mergeCommit && !!job.ciRecoveryAttemptAt && !job.ciFollowupKey;
        case 'ci-recovery-original-readback':
            return (job.stage === 'ci-recovery' || job.stage === 'closeout') && run.role === 'pm' &&
                !!job.mergeCommit && !!job.ciRecoveryAttemptAt && !job.ciFollowupKey;
        case 'github-ci-diagnosis': {
            const repair = job.ciRepairs?.at(-1);
            return job.stage === 'lead-pr' && run.role === 'lead' && repair?.head === job.head && !!repair.diagnosisStarted;
        }
        case 'github-pr-metadata-assessment':
            return ['draft', 'prepare-pr'].includes(job.stage) && metadataWorker(job, run, claim);
        default:
            return false;
    }
}

function recoveryStage(job: TicketJob, request: HarnessRequest, run: WorkTime, claim: WorkClaim) {
    if (request.action === 'reconcile-validation' && request.qaCaseSelection)
        return run.stage === readerStage && run.role === 'qa' && currentQASelection(job, request) &&
            job.qaCaseReadback?.claim === claim.id;
    if (request.action === 'reconcile-review' && run.stage === diagnosisReaderStage) {
        const saved = job.diagnosisReadback;
        return job.stage === 'review' && run.role === 'lead' && saved?.claim === claim.id &&
            saved.request === request.id && saved.original === request.head;
    }
    if (request.action === 'reconcile-pr-metadata')
        return job.prMetadataRepair?.original?.requestId === request.id && metadataWorker(job, run, claim);
    return (request.action !== 'resume-discovery' || run.role === 'lead') && readers[request.action]?.includes(run.stage);
}

function matchesClaim(store: Store, project: string, job: TicketJob, stop: string | undefined, visit: string, claim: WorkClaim, worker?: WorkTime) {
    if (!claim.deliveryVisit) return false;
    // Setup may save the first base before the writer starts. Older jobs can omit the base entirely.
    const initialSetup = (candidate: TicketJob) => candidate.stage === 'implement' && !!(candidate.head || candidate.candidateBase) &&
        ['', undefined].some(candidateBase => claim.deliveryVisit === deliveryVisit(project, { ...candidate, head: '', candidateBase }, stop));
    if (claim.deliveryVisit === visit || initialSetup(job)) return true;
    if (!worker) return false;
    // While the claim is still held, credit only the one result just appended by its completed worker.
    const step = job.steps?.at(-1);
    if (worker.status !== 'completed' || !worker.endedAt || step?.stage !== job.stage) return false;
    const prior = job.steps.slice(0, -1);
    const original = { ...job, steps: prior };
    if (claim.deliverySteps !== digest(prior) ||
        claim.deliveryVisit !== deliveryVisit(project, original, stop) && !initialSetup(original)) return false;
    if (step.workerId) return step.workerId === worker.id;
    // Ordinary closeout can append the native result without a worker ID on the step.
    const receipt = completedResult(store, worker);
    if (!receipt) return false;
    try {
        return isDeepStrictEqual(JSON.parse(receipt.bytes.toString('utf8')).result, step.result);
    } catch {
        return false;
    }
}

function verifiedBoard(job: TicketJob, stop: string | undefined) {
    if (!stop) return false;
    const binding = job.retry?.binding;
    const moves = binding?.mode === 'board' && binding.stop === stop && !bindingChanged(job, binding)
        ? binding.updates : undefined;
    return job.boardUpdates?.some(update => update.status === 'verified' && update.stage === job.stage && update.head === job.head &&
        (Date.parse(update.at) >= Date.parse(stop) || moves?.some(saved =>
            saved.item === update.item && saved.field === update.field && saved.option === update.option && saved.at === update.at)));
}

/** Correlate a worker to the claim that actually admitted it, including the original stop on entry. */
export function deliveryEvidence(store: Store) {
    const project = store.project.id;
    const claims = store.activeClaims().filter(c => c.status === 'running' && !c.endedAt && c.work.projectId === project && c.lane === 'delivery');
    const workers = new Map((store.state.workLog || []).filter(w => w.claimId).map(w => [w.claimId, w]));
    const requests = new Map<string, HarnessRequest[]>();
    for (const request of store.state.coordination?.requests || []) {
        if (!request.deliveryVisit && request.action !== 'reconcile-pr-metadata') continue;
        const siblings = requests.get(request.key);
        if (siblings) siblings.push(request);
        else requests.set(request.key, [request]);
    }
    const recoveryClaims = new Map(claims.filter(c => c.work.kind === 'reconciliation').map(c => [c.work.id, c]));
    const readerClaim = (request: HarnessRequest) => {
        const claim = recoveryClaims.get(request.id);
        if (request.status === 'working' && claim?.stage === request.action && claim.lane === request.lane) return claim;
    };
    return (job: TicketJob) => {
        const direct = claims.find(c => c.work.kind === 'delivery' && c.work.id === job.id && c.stage === job.stage);
        const stop = job.stop?.at ?? (job.status === 'working' ? direct?.deliveryStop : undefined);
        const visit = deliveryVisit(project, job, stop);
        const matches = (requests.get(job.key) ?? []).filter(request => {
            const binding = request.deliveryVisit;
            const exact = binding && binding.visit === visit && request.id === binding.id &&
                request.action === binding.action && request.head === binding.head;
            // Metadata admission has its own persisted original worker, revision and park lease.
            return (exact || !binding && request.action === 'reconcile-pr-metadata') && originalJob(store, request) === job;
        });
        const workerOn = (claim?: WorkClaim) => {
            const run = claim && workers.get(claim.id);
            return claim && run && run.requestId === job.id && run.ticket === job.key && run.lane === claim.lane &&
                Date.parse(run.startedAt) >= Date.parse(claim.claimedAt) ? run : undefined;
        };
        const readerFor = (request: HarnessRequest) => {
            const claim = readerClaim(request), reader = workerOn(claim);
            if (claim && reader && recoveryStage(job, request, reader, claim)) return reader;
        };
        const request = matches.find(r => readerFor(r)?.status === 'running') ||
            matches.find(readerClaim) || matches.find(r => r.status === 'queued') || matches.at(-1);
        const recovery = request && readerClaim(request);
        const directRun = workerOn(direct);
        const directWorker = direct && directRun && directStage(job, directRun, direct) ? directRun : undefined;
        const directMatches = direct && matchesClaim(store, project, job, stop, visit, direct, directWorker);
        const worker = directMatches ? directWorker : request && readerFor(request);
        const last = job.steps?.at(-1);
        const advanced = !job.stop && last && last.stage !== job.stage && job.head && last.result.outcome === 'passed' &&
            last.result.commit === job.head && last.result.evidence?.some(e => e.commit === job.head);
        const operation = worker?.status === 'failed' || worker?.status === 'interrupted' ? 'The worker attempt ' + worker.status + '.'
            : request?.status === 'blocked' || request?.status === 'interrupted' ? 'Recovery attempt ' + request.status + '.'
            : verifiedBoard(job, stop) ? 'Board move verified. The delivery stage still needs verification.'
            : request?.status === 'completed' || worker?.status === 'completed' ? 'Attempt recorded. The delivery stage has not advanced.'
            : worker?.processId ? 'Operation started.'
            : advanced ? 'The previous stage passed on this revision.' : '';
        return { visit, request, worker, operation, claimed: !!(directMatches || recovery), accepted: worker?.status === 'running' && !worker.endedAt };
    };
}
