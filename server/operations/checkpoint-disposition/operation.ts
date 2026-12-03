import { z } from 'zod';
import type { DailyCheckpoint, HarnessRequest } from '../../../src/shared';
import type { CheckpointDispositionIntent } from '../../../src/contracts/checkpoint-disposition';
import { stopReason } from '../../delivery/pipeline/stop-reason';
import { currentOutbox } from '../../conversations/current-outbox';
import { canonicalDigest } from '../../github/identity/route-entry';
import { dailyCheckpointRoute } from '../../office/daily-checkpoint-route';
import { recordAdmission } from '../../store/admission-journal';
import type { Store } from '../../store/store';
import { readDispositionAuthority } from './authority';
import { verifyCheckpointInventory } from './inventory';
import { checkpointActionId, checkpointDigest, checkpointDispositionReceipt, dispositionAction, dispositionBinding, instant, intentShape, savedCheckpointAlert } from './receipt';

const command = z.strictObject({ action: z.literal(dispositionAction), ...intentShape });
const missingHandover = 'Error: Project handover policies have not been saved; the previous automations must remain in place.';

function original(store: Store, intent: CheckpointDispositionIntent): DailyCheckpoint {
    const rows = store.state.coordination?.checkpoints.filter(row => row.id === intent.checkpointId) ?? [];
    if (intent.project !== store.project.id || store.project.provider !== 'github' || intent.actionId !== checkpointActionId(intent.checkpointId) ||
        rows.length !== 1 || checkpointDigest(rows[0]) !== intent.checkpointSha256)
        throw Error('Exact original project, checkpoint and alert required');
    return rows[0];
}

function validate(store: Store, intent: CheckpointDispositionIntent, request?: HarnessRequest, applying = false,
    checkpoint = original(store, intent)) {
    if (store.state.paused || store.state.draining || dailyCheckpointRoute(store.project))
        throw Error('The project must be running and ineligible for daily checkpoints');
    const { requestedAt, startedAt, endedAt } = checkpoint;
    if (checkpoint.status !== 'blocked' || checkpoint.runId !== '' || checkpoint.detail !== missingHandover ||
        [requestedAt, startedAt, endedAt].some(value => !instant.safeParse(value).success) ||
        requestedAt > startedAt || startedAt > endedAt || endedAt > store.clock.now().toISOString() ||
        checkpoint.retryAt || checkpoint.startRetries || checkpoint.reconciliation || checkpoint.continuationId || checkpoint.repairResume)
        throw Error('The original checkpoint cannot be attributed to the pre-admission handover guard');
    if (request?.checkpointDispositionRefusal) throw Error(request.checkpointDispositionRefusal);

    const alert = savedCheckpointAlert(store.state, intent.actionId);
    if (!alert || alert.status !== 'open' || alert.role !== 'pm' || alert.title !== 'Daily checkpoint needs follow-up' ||
        alert.detail !== checkpoint.detail || alert.ticket !== '' || alert.url !== '' ||
        alert.ownerSteps !== undefined || alert.nextAction !== undefined || alert.maintenanceReadback !== undefined ||
        !instant.safeParse(alert.createdAt).success || !instant.safeParse(alert.updatedAt).success)
        throw Error('One exact saved, open Morgan checkpoint alert is required');
    const projected = savedCheckpointAlert({ ...store.state, outbox: currentOutbox(store) }, intent.actionId);
    const alertSha256 = canonicalDigest(alert);
    if (!projected || canonicalDigest(projected) !== alertSha256) throw Error('The saved and projected checkpoint alerts do not agree');
    verifyCheckpointInventory(store, checkpoint, request, applying);
    const authority = readDispositionAuthority(store, intent, checkpoint, alertSha256, alert.updatedAt);
    if (request && canonicalDigest(authority.binding) !== canonicalDigest(request.checkpointDisposition ?? null))
        throw Error('The checkpoint alert or case authority changed after admission');
    return authority;
}

export function dispositionRefusal(store: Store, request: HarnessRequest, claiming = false): string | undefined {
    try {
        const matched = dispositionBinding(store.state, request.id, request);
        if (!matched) return 'The saved disposition intent is missing or ambiguous';
        if (claiming && (matched.request !== request || matched.request.status !== 'queued'))
            return 'The saved disposition selection is no longer current';
        const checkpoint = original(store, matched.binding.intent);
        if (Object.hasOwn(checkpoint, 'disposition')) return 'A checkpoint disposition is already recorded';
        validate(store, matched.binding.intent, matched.request, false, checkpoint);
    } catch (error) {
        return error instanceof Error ? error.message : String(error);
    }
}

export function admitCheckpointDisposition(store: Store, selectors: string[], input: unknown) {
    const { action: _action, ...intent } = command.parse(input);
    if (selectors.length !== 1 || selectors[0] !== intent.project || store.project.id !== intent.project ||
        store.state.project?.repository !== store.project.repository)
        throw Error('Select exactly the configured project named in the disposition');
    return store.transaction(() => {
        const checkpoint = original(store, intent);
        if (Object.hasOwn(checkpoint, 'disposition')) {
            const receipt = checkpointDispositionReceipt(store.state, checkpoint);
            if (!receipt || canonicalDigest(receipt.intent) !== canonicalDigest(intent) ||
                savedCheckpointAlert(store.state, intent.actionId)?.status !== 'resolved')
                throw Error('The recorded disposition does not match this request and resolved alert');
            return { status: 200, body: { receipt } };
        }
        const coordination = store.state.coordination!;
        const previous = coordination.requests?.filter(row => row.action === dispositionAction && row.key === checkpoint.id) ?? [];
        if (previous.length) {
            const [request] = previous;
            if (previous.length !== 1 || request.head !== canonicalDigest(intent)) throw Error('A conflicting disposition intent already exists');
            const refusal = dispositionRefusal(store, request);
            if (refusal) throw Error(refusal);
            if (!['queued', 'working'].includes(request.status)) {
                const { allowRepeat } = validate(store, intent, request);
                if (!allowRepeat || !['blocked', 'interrupted'].includes(request.status))
                    throw Error('The saved disposition cannot be requeued with this approval');
                request.status = 'queued';
                delete request.stop;
                store.emit('checkpoint-disposition-queued', 'Approved checkpoint disposition requeued.', 'pm', checkpoint.id);
            }
            return { status: 202, body: { accepted: true, id: request.id } };
        }
        const { binding } = validate(store, intent);
        const request: HarnessRequest = {
            id: crypto.randomUUID(), action: dispositionAction, lane: 'operations', key: checkpoint.id,
            head: canonicalDigest(intent), requestedAt: store.clock.now().toISOString(), status: 'queued',
            checkpointDisposition: binding, detail: 'Approved local read-back of a checkpoint stopped before admission.',
        };
        (coordination.requests ??= []).push(request);
        recordAdmission(store.db, 'request', request.id, request.requestedAt);
        store.emit('checkpoint-disposition-queued', request.detail, 'pm', checkpoint.id);
        return { status: 202, body: { accepted: true, id: request.id } };
    });
}

export function applyCheckpointDisposition(store: Store, executing: HarnessRequest) {
    store.transaction(() => {
        const matched = dispositionBinding(store.state, executing.id, executing);
        if (!matched) throw Error('The saved disposition intent is missing or ambiguous');
        const { request, binding } = matched;
        if (binding.repository !== store.project.repository) throw Error('The disposition was approved for a different repository');
        const checkpoint = original(store, binding.intent);
        if (Object.hasOwn(checkpoint, 'disposition')) {
            if (checkpointDispositionReceipt(store.state, checkpoint, request) &&
                savedCheckpointAlert(store.state, binding.intent.actionId)?.status === 'resolved') return;
            throw Error('The recorded disposition does not match this request and resolved alert');
        }
        validate(store, binding.intent, request, true, checkpoint);
        checkpoint.disposition = {
            ...binding, kind: 'pre-admission-checkpoint', requestId: request.id,
            intentSha256: request.head, at: store.clock.now().toISOString(),
        };
        store.emit('checkpoint-disposed-before-admission', 'Morgan’s original checkpoint stopped before maintenance admission. Its PM alert was resolved.', 'pm', checkpoint.id);
        const resolved = savedCheckpointAlert(store.state, binding.intent.actionId);
        if (resolved?.status !== 'resolved' || !checkpointDispositionReceipt(store.state, checkpoint, request))
            throw Error('The original checkpoint alert did not read back as resolved');
    });
}

/** Record runner refusal only against the uniquely identified attempted action. */
export function checkpointDispositionFailure(store: Store, request: HarnessRequest) {
    if (request.action !== dispositionAction) return;
    const { id, lane, key, head } = request;
    const digest = canonicalDigest(request.checkpointDisposition ?? null);
    return (error: unknown) => {
        const attempts = store.state.coordination?.requests?.filter(row => row.id === id &&
            row.action === dispositionAction && row.lane === lane && row.key === key && row.head === head &&
            canonicalDigest(row.checkpointDisposition ?? null) === digest);
        if (attempts?.length === 1) {
            const [saved] = attempts;
            saved.status = 'blocked';
            saved.detail = String(error);
            saved.stop = stopReason(error, store.state.paused, store.clock.now());
        }
        store.emit('operation-finished', String(error));
    };
}
