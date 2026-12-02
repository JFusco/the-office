import type { DailyCheckpoint, MaintenanceRun, OfficeSnapshot, WorkTime } from '../shared';

export type VendorReadbackRefusal = 'ownership' | 'harper-proof' | 'vendor-proof' | 'follow-up-proof' | 'comment-readback';

export interface VendorReadbackDisposition {
    version: 1;
    workerId: string;
    followUpWorkerId: string;
    checkpointId: string;
    originalStatus: 'blocked' | 'interrupted';
    actionId: string;
    requestId: string;
    replyId: string;
    proofSha256: string;
    settledAt: string;
    commentsObservedAt: [string, string];
}

export const VENDOR_READBACK_PENDING = 'Morgan needs to verify the original vendor review and the earlier GitHub changes.';
export const VENDOR_READBACK_DONE = 'The earlier GitHub changes were verified. The vendor review remains unfinished.';
export const VENDOR_REJECTION_DIAGNOSTIC = 'Codex reported a response-schema rejection for the original vendor review.';

const refusals: Record<VendorReadbackRefusal, string> = {
    ownership: 'Another owner or a changed assignment prevents verification of this maintenance run.',
    'harper-proof': 'Harper’s earlier handoff lacks independent proof of the complete execution record and read-only network activity.',
    'vendor-proof': 'The original vendor review’s rejection or termination evidence could not be verified.',
    'follow-up-proof': 'The earlier follow-up or its complete effect history could not be verified.',
    'comment-readback': 'GitHub did not confirm every original comment.',
};

export function vendorReadbackDetail(run: MaintenanceRun) {
    return run.vendorReadback ? VENDOR_READBACK_DONE : run.vendorReadbackRefusal ? refusals[run.vendorReadbackRefusal] : VENDOR_READBACK_PENDING;
}

export function isCmsVendorStop(project: { id: string; provider: string } | undefined, run: MaintenanceRun | undefined): run is MaintenanceRun {
    return !!run && project?.id === 'cms-field-vocabulary' && project.provider === 'github' && run.weekly && run.stage === 'vendor-review' &&
        (!run.retirement && ['blocked', 'interrupted'].includes(run.status) || run.status === 'reconciled' && run.vendorReadback?.version === 1);
}

export function strictVendorRejectionHint(detail: string | undefined) {
    return /^(?:Error: )?codex exited 1: Invalid schema for response_format '[^'\r\n]{1,80}': [^\r\n]{1,800}\bstrict schemas?\b/i.test(detail ?? '');
}

/** This only identifies diagnostic text to project. It cannot qualify an execution or effect. */
export function vendorRejectionWorker(state: Pick<OfficeSnapshot, 'maintenance' | 'workLog'>, project: { id: string; provider: string } | undefined, worker: WorkTime) {
    const run = state.maintenance?.runs.find(row => row.id === worker.requestId);
    if (!isCmsVendorStop(project, run) || worker.provider !== 'codex' || worker.stage !== 'vendor-review' || worker.role !== 'pm' || worker.status !== 'failed' ||
        worker.lane !== 'delivery' || !worker.claimId || !worker.endedAt || !worker.sessionId) return undefined;
    if (run.vendorReadback) return run.vendorReadback.workerId === worker.id ? run : undefined;
    const originals = state.workLog?.filter(row => row.requestId === run.id && row.stage === 'vendor-review');
    return originals?.length === 1 && originals[0].id === worker.id &&
        (strictVendorRejectionHint(worker.failure?.detail) || !run.ordinaryVendorAttemptSha256 && strictVendorRejectionHint(run.error)) ? run : undefined;
}

export function vendorRejectionRun(state: Pick<OfficeSnapshot, 'maintenance' | 'workLog'>, project: { id: string; provider: string } | undefined, run: MaintenanceRun | undefined) {
    return isCmsVendorStop(project, run) && (run.vendorReadback?.version === 1 || !!state.workLog?.some(worker => worker.requestId === run.id && vendorRejectionWorker(state, project, worker)));
}

export function vendorCheckpointMirror(run: MaintenanceRun, checkpoint: DailyCheckpoint) {
    return run.checkpointId === checkpoint.id && checkpoint.runId === run.id && ['blocked', 'interrupted'].includes(checkpoint.status) &&
        !checkpoint.repairResume?.needsFollowup && !!run.error && checkpoint.detail === run.error;
}
