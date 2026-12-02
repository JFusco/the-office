import { randomUUID } from 'node:crypto';
import { homedir } from 'node:os';
import { resolve } from 'node:path';
import type { MaintenanceRun, TeamMessage } from '../../src/shared';
import { VENDOR_READBACK_DONE, vendorReadbackDetail, type VendorReadbackRefusal } from '../../src/contracts/vendor-review-readback';
import { digest } from '../store/readback-evidence';
import type { Store } from '../store/store';
import type { command } from '../workers/process';
import { inspectHistoricalCommands } from './pre-tool-command-inventory';
import { bindOriginalComments, readOriginalComments } from './pre-tool-comment-readback';
import { proveOriginalFollowUp } from './pre-tool-follow-up';
import { bindOriginalMaintenanceWorkers, proveOriginalVendorRejection } from './pre-tool-vendor-proof';
import { bindVendorReadbackOwner, vendorConversationClaim } from './vendor-readback-ownership';
import { vendorReadbackFiles } from './vendor-readback-files';

export function finishVendorReadbackAlias(store: Store, message: TeamMessage, run: MaintenanceRun, body = vendorReadbackDetail(run)) {
    store.transition('maintenance-readback-held', 'Morgan kept the maintenance read-back under its original outbox action.', () => {
        message.status = 'answered';
        store.state.messages.push(localReply(message, body, store.clock.now().toISOString()));
    }, message.to, message.ticket);
}

function localReply(message: TeamMessage, body: string, createdAt: string): TeamMessage {
    return {
        id: randomUUID(), requestId: message.requestId, from: 'pm', to: message.to, ticket: message.ticket,
        actionId: message.actionId, body, status: 'answered', createdAt, sessionId: '', error: '',
        recheck: false, recipients: [], receipts: [],
    };
}

export async function reconcilePreToolVendorReview(
    store: Store, run: MaintenanceRun, message: TeamMessage, execute: typeof command,
    nativeRoot = resolve(homedir(), '.codex', 'sessions'),
) {
    const files = vendorReadbackFiles(), originalStatus = run.status, originalError = run.error;
    let refusal: VendorReadbackRefusal = 'ownership';
    try {
        const owner = bindVendorReadbackOwner(store, run, message);
        const checkOwner = () => {
            refusal = 'ownership';
            const hold = owner.check();
            if (hold) {
                refusal = hold;
                throw new Error('The original Harper history remains unverified');
            }
        };
        checkOwner();
        refusal = 'vendor-proof';
        const workers = bindOriginalMaintenanceWorkers(store, run, files);
        const vendor = proveOriginalVendorRejection(store, workers.rejected, nativeRoot, files);
        refusal = 'follow-up-proof';
        const followUp = proveOriginalFollowUp(store, run, workers.followUp, nativeRoot, files);
        const check = () => {
            checkOwner();
            refusal = 'vendor-proof';
            workers.assertWorkers();
            vendor.assertTerminated();
            refusal = 'follow-up-proof';
            followUp.assertTerminated();
            files.assertCurrent();
        };
        const originalWrites = await inspectHistoricalCommands(execute, store.project.repo, {
            repository: store.project.repository, runId: run.id, dataRoot: store.dataRoot,
            workerId: workers.followUp.worker.id, schemaPath: resolve(workers.followUp.dir, 'schema.json'),
        }, followUp.pairs);
        check();
        const original = bindOriginalComments(store, run.id, workers.followUp.worker, files, originalWrites, followUp.receipts, followUp.priorReadbacks);
        const observations = await readOriginalComments(store, execute, original, () => { check(); refusal = 'comment-readback'; });
        const proofSha256 = digest(files.snapshots.map(({ sha256 }) => sha256));
        store.transition('maintenance-reconciled', VENDOR_READBACK_DONE, () => {
            check();
            const settledAt = store.clock.now().toISOString(), reply = localReply(message, VENDOR_READBACK_DONE, settledAt);
            if (!run.checkpointId || (run.status !== 'blocked' && run.status !== 'interrupted')) throw new Error('The maintenance status changed');
            run.vendorReadback = {
                version: 1, workerId: workers.rejected.worker.id, followUpWorkerId: workers.followUp.worker.id,
                checkpointId: run.checkpointId, originalStatus: run.status, actionId: message.actionId, requestId: message.id,
                replyId: reply.id, proofSha256, settledAt, commentsObservedAt: observations,
            };
            delete run.vendorReadbackRefusal;
            run.status = 'reconciled';
            message.status = 'answered';
            store.state.messages.push(reply);
        }, 'pm');
    } catch {
        store.transition('maintenance-readback-held', 'Morgan could not verify the original maintenance run.', () => {
            const saved = store.state.maintenance?.runs.find(row => row.id === run.id);
            const request = store.state.messages.find(row => row.id === message.id);
            if (saved && !saved.vendorReadback && saved.status === originalStatus && saved.error === originalError &&
                ['blocked', 'interrupted'].includes(saved.status)) saved.vendorReadbackRefusal = refusal;
            if (request?.status === 'working' && request.actionId === message.actionId && vendorConversationClaim(store, request)) {
                request.status = 'answered';
                if (saved) store.state.messages.push(localReply(request, vendorReadbackDetail(saved), store.clock.now().toISOString()));
            }
        }, 'pm');
    }
}
