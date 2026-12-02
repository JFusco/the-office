import type { MaintenanceRun, OfficeSnapshot, TeamMessage } from '../../src/shared';
import { bindings } from '../knowledge/handoff-admission';
import { vendorReadbackInvestigation } from './vendor-readback-action';

const localReadActions = new Set([
    'Read local inventory',
    'Attempt required read-only Office GETs',
    'attempt-session-coverage-and-knowledge-read',
]);

export function hasUnsettledReadbackReceipt(message: TeamMessage): boolean {
    return (message.receipts ?? []).some(receipt => !receipt.verified || receipt.uncertain);
}

/** A name for an existing refusal. Matching this history gives no permission to settle it. */
export function isHarperReadbackProofHold(state: OfficeSnapshot, run: MaintenanceRun, family: TeamMessage[], blocked: TeamMessage[]): boolean {
    if (!blocked.length) return false;
    for (const reply of blocked) {
        const pair = family.filter(row => row.requestId === reply.requestId || row.id === reply.requestId || row.id === reply.id);
        const request = pair.find(row => row.id === row.requestId);
        if (pair.length !== 2 || !request || request === reply || request.id !== reply.requestId ||
            request.from !== 'knowledge' || request.to !== 'pm' || reply.from !== 'pm' || reply.to !== 'pm' ||
            request.status !== 'answered' || reply.status !== 'answered' || request.supersededByHandoffId || reply.supersededByHandoffId ||
            !request.sessionId || reply.sessionId !== request.sessionId || reply.actionId !== request.actionId) return false;

        const sources = state.knowledge?.followups?.filter(row => bindings(row).includes(request.id)) ?? [];
        const [followup] = sources;
        if (sources.length !== 1 || request.actionId !== `harper:${followup.id}`) return false;
        if (followup.source.kind === 'investigation') {
            const investigations = state.it?.investigations?.filter(row => row.id === followup.source.id) ?? [];
            if (investigations.length !== 1 || vendorReadbackInvestigation(state, investigations[0]) !== run) return false;
        } else if (followup.source.kind !== 'maintenance' || followup.source.id !== run.id) return false;

        const workers = state.workLog?.filter(worker => worker.sessionId === request.sessionId) ?? [];
        const [worker] = workers;
        if (workers.length !== 1 || worker.requestId !== request.id || worker.stage !== 'conversation-readback' ||
            worker.lane !== 'delivery' || worker.role !== 'pm' || worker.provider !== 'codex' ||
            worker.status !== 'completed' || worker.executionStatus !== 'completed' || !worker.endedAt || !worker.claimId) return false;

        const receipts = reply.receipts.filter(receipt => !receipt.verified || receipt.uncertain);
        if (receipts.some(receipt => receipt.verified !== false || receipt.uncertain !== false ||
            !localReadActions.has(receipt.action) ||
            !/^http:\/\/127\.0\.0\.1:[1-9]\d{0,4}(?:\/api\/(?:sessions|knowledge\/lookup)|\/)?$/.test(receipt.target) ||
            reply.receipts.filter(row => row.id === receipt.id).length !== 1)) return false;
    }
    return true;
}
