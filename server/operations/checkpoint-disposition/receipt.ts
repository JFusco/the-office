import { z } from 'zod';
import type { DailyCheckpoint, HarnessRequest, HumanAction, OfficeSnapshot, WorkRef } from '../../../src/shared';
import { canonicalDigest } from '../../github/identity/route-entry';

export const dispositionAction = 'dispose-pre-admission-checkpoint';
export const checkpointActionId = (id: string) => `checkpoint:${id}`;
export const sha256 = z.string().regex(/^[a-f0-9]{64}$/);
export const identity = z.string().min(1).max(240);
export const instant = z.iso.datetime({ precision: 3 });
export const intentShape = {
    project: identity, checkpointId: identity, checkpointSha256: sha256, actionId: identity, caseId: identity,
};
const intentSchema = z.strictObject(intentShape);
const bindingShape = {
    intent: intentSchema, repository: identity, alertSha256: sha256, alertUpdatedAt: instant,
    approvalVersion: identity, custodyVersion: identity, evidenceSha256: sha256,
};
const bindingSchema = z.strictObject(bindingShape);
const receiptSchema = z.strictObject({
    ...bindingShape, kind: z.literal('pre-admission-checkpoint'), requestId: identity, intentSha256: sha256, at: instant,
});

export function checkpointDigest(checkpoint: DailyCheckpoint) {
    const { disposition: _disposition, ...original } = checkpoint;
    return canonicalDigest(original);
}

export function dispositionBinding(state: OfficeSnapshot, id: string, expected?: HarnessRequest) {
    const stored = storedDispositionBinding(state, id, expected);
    if (stored && stored.binding.repository === state.project?.repository) return stored;
}

function storedDispositionBinding(state: OfficeSnapshot, id: string, expected?: HarnessRequest) {
    const rows = state.coordination?.requests?.filter(request => request.id === id) ?? [];
    if (rows.length !== 1) return;
    const [request] = rows;
    const parsed = bindingSchema.safeParse(request.checkpointDisposition);
    if (request.action !== dispositionAction || request.lane !== 'operations' || !parsed.success) return;
    const binding = parsed.data, intent = binding.intent;
    if (state.project?.provider !== 'github' || intent.project !== state.project.id || request.key !== intent.checkpointId ||
        intent.actionId !== checkpointActionId(intent.checkpointId) || request.head !== canonicalDigest(intent)) return;
    if (expected && (expected.id !== request.id || expected.action !== request.action || expected.lane !== request.lane ||
        expected.key !== request.key || expected.head !== request.head || canonicalDigest(expected.checkpointDisposition ?? null) !== canonicalDigest(binding))) return;
    return { request, binding };
}

export function savedCheckpointAlert(state: OfficeSnapshot, id: string): HumanAction | undefined {
    const rows = state.outbox.filter(action => action.id === id);
    return rows.length === 1 ? rows[0] : undefined;
}

export function checkpointDispositionReceipt(state: OfficeSnapshot, checkpoint: DailyCheckpoint, expected?: HarnessRequest) {
    const match = checkpointReceiptAlertEvidence(state, checkpoint, expected);
    if (match?.open && !match.request.checkpointDispositionAlertMismatch &&
        match.receipt.repository === state.project?.repository) return match.receipt;
}

/** A foreign repository shows the ordinary alert from the exact saved resolved successor. */
export function reopenForeignCheckpointAlert(state: OfficeSnapshot, checkpoint: DailyCheckpoint) {
    const match = checkpointReceiptAlertEvidence(state, checkpoint);
    if (match?.open && !match.request.checkpointDispositionAlertMismatch &&
        match.receipt.repository !== state.project?.repository && match.alert?.status === 'resolved') return match.open;
}

/** Returns the unique structurally bound receipt and whether its saved alert still matches. */
export function checkpointReceiptAlertEvidence(state: OfficeSnapshot, checkpoint: DailyCheckpoint, expected?: HarnessRequest) {
    const evidence = inspectCheckpointReceipt(state, checkpoint, expected);
    if (evidence?.request) return { ...evidence, request: evidence.request };
}

/** Gives refresh the saved alert to retain until the receipt's request can be identified. */
export function checkpointAlertRefreshEvidence(state: OfficeSnapshot, checkpoint: DailyCheckpoint) {
    const evidence = inspectCheckpointReceipt(state, checkpoint);
    if (!evidence) return;
    return { requestId: evidence.receipt.requestId, request: evidence.request, alert: evidence.alert, matches: !!evidence.open };
}

function inspectCheckpointReceipt(state: OfficeSnapshot, checkpoint: DailyCheckpoint, expected?: HarnessRequest) {
    const result = receiptSchema.safeParse(checkpoint.disposition);
    if (!result.success || state.coordination?.checkpoints.filter(row => row.id === checkpoint.id).length !== 1) return;
    const { kind: _kind, requestId, intentSha256, at, ...binding } = result.data;
    const { intent } = binding;
    if (state.project?.provider !== 'github' || intent.project !== state.project.id || intent.checkpointId !== checkpoint.id ||
        intent.actionId !== checkpointActionId(checkpoint.id) || intent.checkpointSha256 !== checkpointDigest(checkpoint) ||
        intentSha256 !== canonicalDigest(intent)) return;
    const stored = storedDispositionBinding(state, requestId, expected);
    const request = stored && canonicalDigest(stored.binding) === canonicalDigest(binding) ? stored.request : undefined;
    const alert = savedCheckpointAlert(state, intent.actionId);
    const open = alert?.status === 'open' ? alert : alert?.status === 'resolved' && alert.updatedAt === at
        ? { ...alert, status: 'open' as const, updatedAt: binding.alertUpdatedAt } : undefined;
    return { receipt: result.data, request, alert,
        open: open && canonicalDigest(open) === binding.alertSha256 ? open : undefined };
}

export function disposedCheckpointWork(state: OfficeSnapshot, work: Omit<WorkRef, 'kind'> & { kind: string }) {
    if (work.projectId !== state.project?.id) return;
    if (work.kind === 'checkpoint') {
        const checkpoint = state.coordination?.checkpoints.find(row => row.id === work.id);
        return checkpoint && checkpointDispositionReceipt(state, checkpoint);
    }
    if (work.kind === 'reconciliation') {
        const matched = dispositionBinding(state, work.id);
        if (!matched) return;
        const checkpoint = state.coordination?.checkpoints.find(row => row.id === matched.binding.intent.checkpointId);
        return checkpoint && checkpointDispositionReceipt(state, checkpoint, matched.request);
    }
}
