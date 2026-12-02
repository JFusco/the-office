import { sanitize } from '../office/security';
import { digest } from '../store/readback-evidence';
import type { ITInvestigation } from '../../src/contracts/it-investigations';
import type { MaintenanceRun, OfficeSnapshot } from '../../src/shared';
import { isCmsVendorStop, strictVendorRejectionHint, vendorCheckpointMirror, vendorRejectionWorker } from '../../src/contracts/vendor-review-readback';

export const ORDINARY_VENDOR_WORKER_UNAVAILABLE = 'The original vendor review worker is unavailable for maintenance read-back.';

type ActionState = Pick<OfficeSnapshot, 'project' | 'messages' | 'maintenance' | 'workLog' | 'knowledge' | 'it' | 'coordination'>;

/** Ordinary read-back requires a positively identified original vendor attempt. */
export function vendorReadbackRoute(state: Pick<ActionState, 'project' | 'workLog'>, run: MaintenanceRun | undefined) {
    if (!isCmsVendorStop(state.project, run)) return undefined;
    const scoped = { mode: 'scoped' } as const;
    if (run.vendorReadback || (!run.ordinaryVendorAttemptSha256 && strictVendorRejectionHint(run.error))) return scoped;
    const stages = run.steps.filter(step => step.stage === 'vendor-review');
    const [step] = stages;
    const savedOrdinaryStop = stages.length === 1 && step.role === 'pm' &&
        !strictVendorRejectionHint(step.result.blocker) && ['blocked', 'reroute'].includes(step.result.outcome);
    const attempts = state.workLog?.filter(worker => worker.requestId === run.id && worker.stage === 'vendor-review') ?? [];
    // A retained vendor result is positive evidence of a different stop. Legacy rows without
    // the owning worker still use ordinary reporting, while execution requires that owner.
    if (!attempts.length && savedOrdinaryStop && !run.ordinaryVendorAttemptSha256) return { mode: 'ordinary-unowned' } as const;
    if (attempts.length !== 1) return scoped;
    const [worker] = attempts;
    if (!worker.id || !worker.endedAt || !worker.claimId || !worker.sessionId || worker.provider !== 'codex' ||
        worker.role !== 'pm' || worker.lane !== 'delivery' || strictVendorRejectionHint(worker.failure?.detail)) return scoped;
    if (state.workLog?.some(other => other !== worker && (other.id === worker.id ||
        other.claimId === worker.claimId || other.sessionId === worker.sessionId))) return scoped;
    const acceptedStop = savedOrdinaryStop && !worker.failure && worker.executionStatus === 'completed' &&
        Date.parse(step.at) >= Date.parse(worker.endedAt) &&
        (step.result.outcome === 'blocked' && ['blocked', 'completed'].includes(worker.status) ||
            step.result.outcome === 'reroute' && worker.status === 'completed');
    const failedStop = !stages.length && !worker.executionStatus && worker.status === 'failed' && worker.failure?.detail;
    if (!acceptedStop && !failedStop) return scoped;

    const attemptSha256 = digest([run.id, worker.id, worker.claimId, worker.sessionId, worker.endedAt,
        worker.status, worker.executionStatus, worker.failure, step?.at, step?.result.outcome, step?.result.blocker]);
    if (run.ordinaryVendorAttemptSha256) {
        if (run.ordinaryVendorAttemptSha256 !== attemptSha256) return scoped;
    } else if (failedStop && failedStop.replace(/^Error: /, '') !== sanitize(run.error.replace(/^Error: /, '')).slice(0, 1000)) {
        return scoped;
    }
    return { mode: 'ordinary', attemptSha256 } as const;
}

export function requiresVendorReadback(state: Pick<ActionState, 'project' | 'workLog'>, run: MaintenanceRun | undefined): boolean {
    return vendorReadbackRoute(state, run)?.mode === 'scoped';
}

export function vendorReadbackInvestigation(state: Pick<ActionState, 'project' | 'maintenance' | 'workLog'>, investigation: ITInvestigation) {
    const { source } = investigation;
    if (source.kind !== 'worker' || !source.id || !source.workerIds.includes(source.id)) return undefined;
    const worker = state.workLog?.find(row => row.id === source.id && row.requestId === source.requestId);
    return worker && vendorRejectionWorker(state, state.project, worker);
}

export function localVendorReadback(state: Pick<ActionState, 'project' | 'workLog'>, run: MaintenanceRun, includeUnowned: boolean) {
    const route = vendorReadbackRoute(state, run);
    return route?.mode === 'scoped' || includeUnowned && route?.mode === 'ordinary-unowned';
}

export function vendorReadbackInvestigationAlias(state: Pick<ActionState, 'project' | 'maintenance' | 'workLog'>, investigation: ITInvestigation, includeUnowned = false) {
    const exact = vendorReadbackInvestigation(state, investigation);
    if (exact) return exact;
    const { source } = investigation;
    // Preserve the independent route when the retained source is a worker in a different stage.
    if (source.kind !== 'worker' || !source.id || !source.workerIds.includes(source.id)) return undefined;
    const linked = state.workLog?.filter(worker => worker.id === source.id && worker.requestId === source.requestId);
    if (linked?.length === 1 && linked[0].stage !== 'vendor-review') return undefined;
    return state.maintenance?.runs.find(run => run.id === source.requestId && localVendorReadback(state, run, includeUnowned));
}

export function vendorReadbackAction(state: ActionState, action: string, messageId?: string, includeUnowned = false) {
    const maintenance = (id: string) => state.maintenance?.runs.find(run => run.id === id && localVendorReadback(state, run, includeUnowned));
    const match = (kind: string, id: string, owner: string | undefined) => {
        if (kind === 'maintenance') return maintenance(id);
        if (kind === 'checkpoint') {
            const checkpoint = state.coordination?.checkpoints.find(row => row.id === id);
            return checkpoint && state.maintenance?.runs.find(run => localVendorReadback(state, run, includeUnowned) && vendorCheckpointMirror(run, checkpoint));
        }
        if (kind !== 'harper' || !owner) return undefined;
        const handoff = state.knowledge?.followups?.find(row => row.id === id && (row.handoffId === owner || row.handoffIds?.includes(owner)));
        if (handoff?.source.kind === 'maintenance') return maintenance(handoff.source.id);
        if (handoff?.source.kind !== 'investigation') return undefined;
        const investigation = state.it?.investigations?.find(row => row.id === handoff.source.id && row.source.kind === 'worker');
        return investigation && vendorReadbackInvestigationAlias(state, investigation, includeUnowned);
    };
    let current = action;
    let owner = messageId;
    const visited = new Set<string>();
    while (current && visited.size < 20 && !visited.has(current)) {
        visited.add(current);
        const colon = current.indexOf(':');
        if (colon === -1) return undefined;
        const kind = current.slice(0, colon), id = current.slice(colon + 1);
        if (kind !== 'message') return match(kind, id, owner);
        const original = state.messages.find(row => row.id === id);
        owner = original?.id;
        current = original?.actionId ?? '';
    }
    return undefined;
}
