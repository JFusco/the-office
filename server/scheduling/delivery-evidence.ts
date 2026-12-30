import { isDeepStrictEqual } from 'node:util';
import { deliveryVisit, matchesDeliveryVisit } from '../../src/contracts/ticket-progress';
import type { HarnessRequest, TicketJob, WorkClaim, WorkTime } from '../../src/shared';
import { bindingChanged } from '../delivery/attempts/retry-binding';
import { resolveDeliveryWork } from '../delivery/harness/delivery-subject';
import { readerStage } from '../delivery/recovery/qa-case/reader';
import { diagnosisReaderStage } from '../delivery/recovery/repair-diagnosis/reserved-reader';
import { blockedBoardId } from '../delivery/recovery/board-block-history';
import { verifiedPreflightMove } from './verified-preflight-move';
import { observedBoardAttemptId } from '../delivery/recovery/board-preflight';
import { stoppedAt } from '../delivery/stopped-card/eligible';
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
    'reconcile-activation': ['scope-repair', 'review'],
};

const savedResultStages = new Map<string, TicketJob['stage']>([
    ['reconcile-preparation', 'prepare-pr'], ['reconcile-review', 'lead-pr'],
    ['reconcile-base-update', 'update-base'], ['reconcile-closeout', 'closeout'],
]);

function stopped(job: TicketJob) {
    return job.status === 'blocked' || job.status === 'interrupted';
}

function savedResultJob(store: Store, request: HarnessRequest, stage: TicketJob['stage']) {
    const sameKey = store.state.coordination?.jobs?.filter(job => job.key === request.key) ?? [];
    const live = sameKey.filter(job => job.status !== 'cancelled');
    const [job] = live;
    if (live.length !== 1 || job.stage !== stage || !stopped(job)) return;
    if (stage === 'prepare-pr' && job.status !== 'blocked') return;
    // The legacy closeout handler selects the first same-key closeout, including cancelled records.
    if (stage === 'closeout' && sameKey.find(candidate => candidate.stage === stage) !== job) return;
    if (stage === 'update-base' && (blockedBoardId(job) || job.baseRefreshResume?.publisherDecision)) return;
    return job;
}

function activationContext(job: TicketJob, request: HarnessRequest, original?: WorkTime) {
    if (!stopped(job)) return false;
    const continuation = job.implementationContinuation;
    const reservation = continuation?.sourceConfig?.reservation;
    if (reservation)
        return reservation.head === job.head && reservation.phase === continuation.phase &&
            (job.stage === 'scope-repair' && reservation.phase === 'repair' ||
                job.stage === 'review' && reservation.phase === 'technical-review') &&
            (original ? original.claimId === reservation.claimId : request.head === reservation.claimId);
    return job.stage === 'scope-repair' && continuation?.phase === 'activation' &&
        !job.pr && !job.existingPR && !job.mergeAttempt && !job.mergeIntentId &&
        original?.role === 'developer' && original.status === 'failed';
}

function originalJob(store: Store, request: HarnessRequest) {
    const savedStage = !request.head && savedResultStages.get(request.action);
    if (savedStage) return savedResultJob(store, request, savedStage);
    const subject = resolveDeliveryWork(store, { projectId: store.project.id, kind: 'reconciliation', id: request.id });
    if (subject.kind !== 'job' || subject.request !== request) return;
    const job = subject.job, stagesForRequest = recoveryStages[request.action];
    if (stagesForRequest && !stagesForRequest.includes(job.stage)) return;
    if (job.status === 'completed' || !job.stop && !job.parked && !job.stoppedCard && job.status !== 'interrupted' && job.status !== 'blocked') return;
    // The native resolver already checks card, metadata, revision and source-config subjects.
    if (request.action === 'reconcile-pr-metadata')
        return request.prMetadataRecovery?.parkAt === job.parked?.at ? job : undefined;
    if (request.action === 'reconcile-base-update') {
        if (request.publisherBase)
            return !request.publisherBase.decision && job.status === 'blocked' && ['lead-pr', 'merge'].includes(job.stage) &&
                job.stoppedCard?.stage === job.stage && job.stoppedCard.stop === stoppedAt(job) ? job : undefined;
        // An ordinary uncertain move has its own admission, even without a stopped-board episode.
        const episode = blockedBoardId(job);
        if (job.stage !== 'update-base' || !stopped(job) ||
            (episode || request.boardPreflightId) && request.boardPreflightId !== (episode ?? observedBoardAttemptId(store, job))) return;
    }
    const workers = store.state.workLog || [];
    const original = workers.find(w => w.id === request.head && w.requestId === job.id && w.ticket === job.key);
    if (request.action === 'reconcile-activation' && !activationContext(job, request, original)) return;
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
    if (job) request.deliveryVisit = { visit: deliveryVisit(store.project.id, job), id: request.id, action: request.action, head: request.head,
        ...(request.boardPreflightId && { boardPreflightId: request.boardPreflightId }) };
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

function matchesClaim(store: Store, project: string, job: TicketJob, stop: string | undefined, episode: string | undefined, visit: string, claim: WorkClaim, worker?: WorkTime) {
    if (!claim.deliveryVisit) return false;
    const boundVisit = store.state.coordination?.deliverySetupVisits?.[claim.id] ?? claim.deliveryVisit;
    if (matchesDeliveryVisit(boundVisit, visit)) return true;
    if (!worker) return false;
    // While the claim is still held, credit only the one result just appended by its completed worker.
    const step = job.steps?.at(-1);
    if (worker.status !== 'completed' || !worker.endedAt || step?.stage !== job.stage) return false;
    const prior = job.steps.slice(0, -1);
    const original = { ...job, steps: prior };
    if (claim.deliverySteps !== digest(prior) || !matchesDeliveryVisit(boundVisit, deliveryVisit(project, original, stop, episode))) return false;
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

function exactRequestVisit(request: HarnessRequest, visit: string) {
    const binding = request.deliveryVisit;
    return binding && matchesDeliveryVisit(binding.visit, visit) && binding.id === request.id && binding.action === request.action &&
        binding.head === request.head && binding.boardPreflightId === request.boardPreflightId;
}

function verifiedBoard(job: TicketJob, stop: string | undefined) {
    if (!stop) return false;
    const binding = job.retry?.binding;
    const moves = binding?.mode === 'board' && binding.stop === stop && !bindingChanged(job, binding)
        ? binding.updates : undefined;
    // A queued base update has not started its writer. A timestamp alone cannot prove the recovered move.
    const preflight = job.stage === 'update-base' && job.status === 'queued';
    return job.boardUpdates?.some(update => update.status === 'verified' && update.stage === job.stage && update.head === job.head &&
        (!preflight && Date.parse(update.at) >= Date.parse(stop) || moves?.some(saved =>
            saved.item === update.item && saved.field === update.field && saved.option === update.option && saved.at === update.at)));
}

// These admissions already retain their own exact revision and stopped-card or park identity.
function hasNativeVisit(request: HarnessRequest) {
    return request.action === 'reconcile-pr-metadata' || request.action === 'reconcile-base-update' && !!request.publisherBase;
}

function pendingCloseoutCleanup(job: TicketJob, visit: string, matches: HarnessRequest[], requests: HarnessRequest[]) {
    const recovery = job.closeoutRecovery;
    if (job.stage !== 'closeout' || !stopped(job) || recovery?.status !== 'cleanup-pending' || !recovery.originalWorkId) return;
    const parent = matches.find(request => request.id === recovery.intentId && request.action === 'reconcile-closeout' &&
        request.status === 'completed' && request.lane === 'delivery' && request.head === recovery.originalWorkId &&
        exactRequestVisit(request, visit));
    if (!parent || recovery.cleanupRequestId === parent.id) return;
    const children = requests.filter(request => request.id === recovery.cleanupRequestId);
    const [child] = children;
    if (children.length === 1 && child.action === 'cleanup-merged-candidate' && child.lane === 'delivery' &&
        child.key === job.key && child.head === recovery.originalWorkId) return child;
}

/** Correlate a worker to the claim that actually admitted it, including the original stop on entry. */
export function deliveryEvidence(store: Store) {
    const project = store.project.id;
    const claims = store.activeClaims().filter(c => c.status === 'running' && !c.endedAt && c.work.projectId === project && c.lane === 'delivery');
    const workers = new Map((store.state.workLog || []).filter(w => w.claimId).map(w => [w.claimId, w]));
    const requests = new Map<string, HarnessRequest[]>();
    const allRequests = store.state.coordination?.requests || [];
    for (const request of allRequests) {
        if (!request.deliveryVisit && !hasNativeVisit(request)) continue;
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
        const clearedStop = !job.stop && job.status === 'working' ? direct : undefined;
        const stop = job.stop?.at ?? clearedStop?.deliveryStop;
        const episode = job.stop?.botRedo?.episode ?? clearedStop?.deliveryStopEpisode;
        const visit = deliveryVisit(project, job, stop, episode);
        const savedRequests = requests.get(job.key) ?? [];
        const matches = savedRequests.filter(request =>
            (exactRequestVisit(request, visit) || !request.deliveryVisit && hasNativeVisit(request)) && originalJob(store, request) === job);
        const workerOn = (claim?: WorkClaim) => {
            const run = claim && workers.get(claim.id);
            return claim && run && run.requestId === job.id && run.ticket === job.key && run.lane === claim.lane &&
                Date.parse(run.startedAt) >= Date.parse(claim.claimedAt) ? run : undefined;
        };
        const readerFor = (request: HarnessRequest) => {
            const claim = readerClaim(request), reader = workerOn(claim);
            if (claim && reader && recoveryStage(job, request, reader, claim)) return reader;
        };
        const cleanup = pendingCloseoutCleanup(job, visit, matches, allRequests);
        const cleanupResume = cleanup && (cleanup.status === 'blocked' || cleanup.status === 'interrupted')
            ? matches.find(r => r.status === 'queued' && r.action === 'reconcile-closeout' && r.head === cleanup.head && r.lane === cleanup.lane)
            : undefined;
        const request = matches.find(r => readerFor(r)?.status === 'running') ||
            matches.find(readerClaim) || cleanupResume || cleanup || matches.find(r => r.status === 'queued') || matches.at(-1);
        const recovery = request && readerClaim(request);
        const directRun = workerOn(direct);
        const directWorker = direct && directRun && directStage(job, directRun, direct) ? directRun : undefined;
        const directMatches = direct && matchesClaim(store, project, job, stop, episode, visit, direct, directWorker);
        const worker = directMatches ? directWorker : request && readerFor(request);
        const last = job.steps?.at(-1);
        const advanced = !job.stop && last && last.stage !== job.stage && job.head && last.result.outcome === 'passed' &&
            last.result.commit === job.head && last.result.evidence?.some(e => e.commit === job.head);
        const operation = worker?.status === 'failed' || worker?.status === 'interrupted' ? 'The worker attempt ' + worker.status + '.'
            : request?.status === 'blocked' || request?.status === 'interrupted' ? 'Recovery attempt ' + request.status + '.'
            : verifiedBoard(job, stop) || verifiedPreflightMove(store, job, savedRequests.filter(r => exactRequestVisit(r, visit))) ? 'Board move verified. The delivery stage still needs verification.'
            : request?.status === 'completed' || worker?.status === 'completed' ? 'Attempt recorded. The delivery stage has not advanced.'
            : worker?.processId ? 'Operation started.'
            : advanced ? 'The previous stage passed on this revision.' : '';
        return { visit, request, worker, operation, claimed: !!(directMatches || recovery), accepted: worker?.status === 'running' && !worker.endedAt };
    };
}
